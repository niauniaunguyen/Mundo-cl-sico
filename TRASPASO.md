# Nóstos — Atenas 386 a.C., Roma 80 d.C. y Tebas hacia 1250 a.C. (en construcción) — documento de traspaso

Juego 3D en primera persona para el navegador, en español. Al empezar se elige la época: **Atenas en la primavera del 386 a.C.** o **Roma en el año 80 d.C.** Sirve para aprender política, filosofía, sociedad y mitos.

- **Archivo jugable:** `atenas.html` + la carpeta `datos/` (desde v266: la página, de unos 70 KB, trae con un cargador el código `datos/juego.js` y los datos —modelos de Blender, personajes, imágenes, relieve real— antes de arrancar; ningún archivo pasa de 16 MB, el límite de una página de Claude). `Nóstos.html` es todo junto, para usar sin conexión (no se guarda en git; lo genera construir.py). `?modo=roma` o `?modo=atenas` en la dirección se salta el selector.
- **Código fuente (desde la v208):** la plantilla `fuente/atenas.src.html` (HTML, CSS e interfaz, con el marcador `@@CODIGO@@`) y el código en módulos `fuente/codigo/NNN_nombre.js`, que `fuente/construir.py` une en orden alfabético. **Antes de tocar nada, lee `fuente/LEEME.md`** (estructura, reglas y pruebas) y mira `fuente/codigo/INDICE.md` para saber en qué módulo está cada cosa. Tras cada cambio: `node herramientas/pruebas/comprobar.js`; antes de publicar, `herramientas/pruebas/todo.sh --navegador`.
- **Modelos:** `modelos/atenas_modelos.blend` (escena de Blender con todas las piezas) y `modelos/atenas_modelos.glb` (lo que carga el juego).
- **Publicado como artefacto:** https://claude.ai/artifact/HPMmRcZdwLro9kjKtCX2U9 (versión 442 del artefacto, v450 del juego). Para actualizarlo desde otra sesión, hay que leerlo primero con la acción `read` del artefacto y luego publicar pasando esa misma URL como `url`. Así se conserva el enlace.
- **Motor:** Three.js r128 (UMD desde cdnjs) y `GLTFLoader` r128 desde jsDelivr (`three@0.128.0/examples/js/loaders/GLTFLoader.js`). Sin compilación: todo el código va inline, dentro de `(function(){ ... })();`.

## Qué contiene
- **Atenas a escala real** (distancias entre barrios comprimidas): Acrópolis con interiores (Partenón, Erecteion, Propileos, Atenea Niké, Calcoteca, Brauronion), Ágora, Pnyx, Areópago, Cerámico/Dípilon, teatro de Dioniso en cuenco sobre la ladera, Odeón, Academia, Liceo, Cinosarges, Olimpieion, murallas, Muros Largos y Pireo.
- **Ciclo día/noche:** 1 hora de juego = 60 s (`clock.h`). Sonido sintetizado con WebAudio: lira, aulós, multitud, viento, olas, cascos de caballo.
- **51 personajes** (array `NPCS`): lecciones, temas, quiz y fuentes. Los históricos van en `HIST`; los inventados se muestran en otro color.
- **Viajeros con árbol genealógico** (`gen`: `{n,d,s,myth,gap,now,w,c:[]}`; `s` = cónyuge, `w` = agrupa hijos por esposa): Esparta, Macedonia, Siracusa, Chipre, Tesalia, Epiro, Cirene (Aristipo), Troya y Tebas (Epaminondas).
- **Demofonte, el librero:** narra 17 mitos (`MYTHS`, `MYTH_CATS`).
- **Teatro con tres obras de Eurípides** (`PLAYS`): *Medea* de 8 a 11 h, *Las troyanas* de 14 a 17 h y *Las bacantes* de 20 a 23 h. Hay actores con máscara, coro, público y subtítulos (`#stage`).
- **Viajes:** en barco (Hagnón, en el Pireo) a Egina, Delos, Naxos, Creta, Lesbos y Troya (Ilión). Por tierra (Lisicles, en la puerta norte; `openLand`) a Tebas, Micenas y Esparta. Los destinos están en `ISLANDS`, en x = 12000 + i·3000; los de tierra tienen `land:true`.
- **Vida cotidiana** (basada en Hernández de la Fuente y López Melero, *Civilización griega*, 2014): nodriza, madre de la novia, maestro, vecina en la fuente, carnicero de sacrificios, inspector del mercado y naviero. Escenas según la hora en `buildSocial`/`updateSocial`: escuela por la mañana, sacrificio al amanecer y cortejo de boda de 18 a 20 h. También hay mojones de hipoteca.
- **Biblioteca (tecla B):** ensayos (`ESSAYS`), lecciones, mitos, lugares (`PLACES` y `PSRC`) y relieves míticos (`RELIEFS` y `RSRC`). Cada entrada tiene fuentes antiguas, estudios modernos y precisiones. El ensayo «Licencias históricas» recoge todo lo inventado.
- **Juicio jugable**, diario, plano y estelas con lugares.

### Novedades de la versión 10
- **Modelos de Blender** (`GLB`, `loadModels`, `glbPart`, `glbGeo`). Si el GLB no carga, todo vuelve a las primitivas de antes.
  - Personas (`makePersonGLB`): chiton masculino y peplo femenino con pliegues, himation, manto femenino, cabeza con cara, pelo, barba, brazos con mano (pivote en el hombro), mangas, sandalias, hidria, ánfora, cesta, bastón, lanza, escudo, yelmo corintio y máscara teatral. Las estatuas (Pártenos, Prómacos, cariátides, frontones) usan el mismo sistema con otros materiales.
  - Columnas dóricas (éntasis, 20 estrías, equino con anillos) y jónicas (basa ática, estrías con filete, capitel con volutas), instanciadas en `finishColumns`.
  - Tejas cobijas en todos los tejados y antefijas con palmeta en los templos (`ROOFS`, `finishRoofs`).
  - Caballo, burro y oveja con las patas articuladas (`animalGLB`).
  - Atributos de los dioses (`G_*`): rayo, cetro, tridente, lira, arco, carcaj, pétaso, caduceo, alas, trigo, antorcha, tirso, corona, diadema, égida, yelmo ático, martillo, pilos y espejo.
  - Cada pieza conserva el nombre del objeto de Blender (P_ persona, C_ columna, R_ tejado, A_ animal, G_ dios). El nombre del material indica su papel (`cloth`, `drape`, `skin`…) y el juego lo sustituye por el color de cada personaje (`ROLE_C`). Las piezas `*_hand` se modelaron en coordenadas del brazo derecho y van colgadas de él.
- **Caballo (tecla H):** `MOUNT`, `callHorse`, `mountHorse`, `dismount`, `updateMount`. Llega al galope desde atrás; con H se monta y se desmonta; montado, el jugador va al triple de velocidad y a 2,55 m de altura. Al embarcar, el caballo se queda en tierra.
- **Glosario lateral:** `GLOSS` (unos 150 términos con sus variantes). Un `MutationObserver` sobre `#dBody` marca cada término en el texto del diálogo y lo explica en `#gloss`, a la derecha (arriba en pantallas estrechas).
- **Doce dioses** (`GODS`, `buildGods`, `updateGods`, `openGod`), fuera de las murallas, junto a lugares de su culto. Tienen la piel con brillo (`glowSkin`) y un halo, aparecen creciendo cuando te acercas, y cada uno tiene tres temas de conversación y un encargo (`quest.need`: `visit` a una estela, `island`, `play`, `wedding` o `captain`). El progreso se guarda en `state.gods` y se ve en la pestaña «Dioses» del diario y como estrellas en el plano.
- Las personas a más de 180 m no se dibujan (`cullT`).

### Novedades de la versión 11
- **Selector de época** (`#modes`, `chooseMode`, variable `MODE`). Cada época guarda su progreso aparte (`SAVE_KEY`: `atenas-386-v1` y `roma-80-v1`). El botón «Época» vuelve al selector.
- **Modo Roma, año 80 d.C.** Todo su código está en dos bloques del fuente, antes del glosario: «ROMA, AÑO 80 d.C.: contenido» y «ROMA, AÑO 80 d.C.: relieve / constructores / construcción del mundo».
  - `romaSetup()` sustituye el contenido de Atenas antes de construir: 24 personajes (`ROMA_NPCS`; 14 históricos en `ROMA_HIST`: Marcial, Quintiliano, Flavio Josefo, Epicteto, Musonio Rufo, Frontino, Plinio el Joven, Tácito, Dion de Prusa, Sulpicia, Rabirio, Atrecto, Prisco, la vestal Cornelia), fuentes (`ROMA_SRC`), 6 leyendas de Roma (`ROMA_MYTHS`, las cuenta el librero Atrecto), 8 ensayos, cronología, 17 zonas, 35 lugares con estela (`ROMA_PLACES`) y un glosario romano de unos 150 términos (`ROMA_GLOSS`, con `rebuildGloss()`). Moneda: sestercios.
  - Relieve: `romaH` (colinas `RHILLS`, zonas llanas `RFLATS`, el Tíber `RIV`/`romaRiverX`/`romaRiverW`, isla Tiberina `ISLA`). `terrainH` llama a `romaH` en modo Roma. El río no se cruza a pie (`tryMove`): hay que usar los puentes.
  - `buildRome()`: Foro (Curia, Rostra, basílicas Julia y Emilia, templos de Saturno, Concordia, Cástor, Divino Julio y Vesta, Casa de las Vestales, Tabularium, estatuas), Capitolio (Júpiter Óptimo Máximo con tejado dorado, Juno Moneta), Palatino (casa de Tiberio, palacio flavio en obras con grúa, Apolo, casa de Augusto, cabaña de Rómulo), Anfiteatro Flavio (80 arcos por piso con las piezas `B_bay_*`, gradas con público, pasillos de entrada por los extremos, gladiadores animados), Coloso, Meta Sudans, Termas de Tito, Circo Máximo (gradas, espina con obelisco y metas, cuatro cuadrigas que corren), foros de César y Augusto, Templo de la Paz con la menorá, Campo de Marte (Panteón, teatros de Pompeyo y Marcelo, pórticos, Mausoleo de Augusto, Ara Pacis, reloj de sol), puentes, Emporio, Acueducto Claudio, Vía Apia con tumbas, Pirámide de Cestio, ínsulas y domus (`H_insa`, `H_insb`, `H_dom`) y campiña.
  - Constructores reutilizables: `romanTemple`, `roundTemple`, `basilica`, `porticus`, `theatre`, `bridge`, `ringGeo` (gradas y muros curvos), `menorah`. `updateRome` anima carreras y combates.
- **Rendimiento:** three r128 crea los `InstancedMesh` con `frustumCulled=false`, así que las zonas de `chunked()` nunca se descartaban por la vista; ahora sí (también en Atenas). Las columnas van por zonas, con un cilindro simple a partir de 260-340 m (`CHUNKS` tiene `near` y `far`). Medido en Roma: 5-16 ms por imagen según el punto.
- **Casas y campo de Atenas** hechos con módulos de Blender (`housesGLB`, `treesGLB`, `buildCountryside`); dioses con más brillo (halo doble, anillo en el suelo y motas).
- **Jinete visible** (`buildAvatar`, `updateAvatar`; tecla V para primera o tercera persona) y **minimapa** permanente (`drawMini`) en las dos épocas.
- **Teatro en Roma** (`ROMA_PLAYS`, `romaTheatres`, `updateRomaTheatre`): seis comedias con escenas por horas, actores con máscara, tañedor de tibia, público y senadores en la orquesta, y subtítulos en `#stage`. Teatro de Pompeyo, Plauto: *La olla* (8-11 h), *La comedia del fantasma* (12-15 h) y *Los Menecmos* (16-19 h). Teatro de Marcelo, Terencio: *Los hermanos*, *La suegra* y *Formión*, a las mismas horas. Se entra a la orquesta por los pasillos laterales. Hablan del tema Aurelia (Ovidio), Lucio Vibio (Tito Livio) y Ambivio (jefe de la compañía). Ensayo «El teatro en Roma».
- **Latinismos:** Tito Verrio, gramático, enseña bajo el pórtico de la Basílica Emilia y explica 103 latinismos (`LATIN`, `latinMenu`, opción `latinBrowser` del NPC); la lista sigue la de las PAU recogida en El Foc de Prometeu (elfocdeprometeu.cat/llatinismes), con explicaciones redactadas en castellano. También están en la biblioteca, en el ensayo «Latinismos». En total, Roma tiene 28 personajes.
- **Decoración según las reconstrucciones** (`romaDecor`, después de `romaCity`): pavimentos que siguen el terreno (`drape`: travertino en el Foro, los foros imperiales, el área Capitolina y otras plazas; mármoles de colores en el Foro de Augusto; anillo de travertino con mojones alrededor del anfiteatro), calzadas de basalto con aceras y bordillos en la ciudad (`romaRoadsDecor`), estatuas ligeras instanciadas (`STATUE_G`, `statue`, `flushStatues`) en frontones (`ROMA.peds`, lo rellena `romanTemple`), áticos de basílicas, arcos del anfiteatro y pórticos del Foro de Augusto, cuadrigas con caballos de Blender (`quadriga`), arcos de Augusto y de Tiberio (`arch`, perfil extruido), columnas rostrales, Miliario de Oro, Ombligo de Roma, Lacus Curtius, Lapis Niger, escudos y mástiles del velario en el anfiteatro, fuentes públicas, altares compitales, miliarios y balcones de madera en las ínsulas (`piece`/`pieceAt`, `flushPieces`). Siete estelas nuevas lo explican.
- **Punto de mira:** sin captura del puntero, el punto de mira (`#cross`) sigue al cursor (la flecha del sistema se oculta) y E apunta a lo que hay bajo él (`aimYaw`).
- **Doble salto:** Espacio otra vez en el aire (`jump()`, `player.jumps`).
- **Ratón:** la cámara gira con solo mover el ratón; con un clic se captura el puntero y gira sin límite. Sin captura, el cursor en el borde izquierdo o derecho sigue girando.

### Traducciones en pausa (desde la versión 33)
- Por decisión del usuario, **los textos nuevos no se traducen** hasta que lo pida. Lo pendiente se lista con `python3 fuente/i18n.py pendientes` (escribe `fuente/i18n/pendientes.md`); mientras tanto, en catalán e inglés esos textos salen en castellano.

### Tareas pendientes acordadas

- **Medidas para un juego más completo y mejor pensado** (2/01, aprobadas; se aplican cuando el usuario cierre la lista): `docs/medidas_juego.md`.

- **Granja: plagas y malas cosechas** (pendiente por decisión de la usuaria). La idea: la roya (robigo) en el cereal, la langosta, la sequía, el granizo y los pájaros que se comen la simiente, con remedios de la época: las Robigalia, el espantapájaros de Príapo, los consejos de Catón y Columela, y la Ambarvalia como protección. Se colgaría de `farmDay` (un suceso al azar según el mes) y del estado de cada parcela.

- **Publicar el juego como web para los alumnos** (pendiente de decisión del usuario).
  - Opción recomendada: conectar el repositorio a Netlify o Cloudflare Pages, que admiten repositorios privados. GitHub Pages exigiría hacerlo público.
  - Cada vez que se suban cambios a la rama elegida (`main-djww2r` para actualizar al momento, o `main` para revisar antes), la web se actualiza sola.
  - Lo que hay que preparar en el repositorio:
    - `index.html` que lleve a `atenas.html`;
    - un aviso dentro del juego de «hay versión nueva, recarga», que consulte un `version.json` cada pocos minutos;
    - la configuración del servicio elegido;
    - una ficha breve para el alumnado sobre guardar y cargar partida.
  - Fuera de claude.ai no funcionan el modo libre en línea ni el diálogo con Platón por IA, porque usan las capacidades del artefacto. Todo lo demás sí.
  - No se recomienda guardar partidas en la nube con cuentas (datos de menores): se mantienen el guardado en el navegador y el archivo de partida.
- **Traducciones de los textos nuevos:** en pausa por decisión del usuario.

### Novedades de la versión 117: ciudades de Hispania reconstruidas y rayas de la iluminación realzada
- **Rayas en ventanas y molduras** con la iluminación realzada: el render target del EffectComposer tenía profundidad de 16 bits (z-fighting). Ahora usa `stencilBuffer:true` (profundidad de 24 bits) y multimuestreo con WebGL2 (`gfxBuild`).
- **Piezas nuevas** (módulo «HISPANIA URBANA», antes de `romaArrive`): `archGeo` (enjuta de arco extruida), `arcadeLine` (acueducto entre dos puntos, varios pisos, hiladas de ladrillo opcionales), `stoneBridge` (puente largo con arcos, pretiles, rampas y plataforma) y `circusH` (circo de provincias con espina, metas y cárceres; se entra a la arena por los cárceres).
- **Tarraco:** el foro provincial ya no está «en obras»: lo terminaron los Flavios. Tiene un recinto porticado del templo, una plaza del concilio con pórticos y los pedestales de los flamines. Se añade el acueducto de les Ferreres (dos pisos, acercado a la ciudad, con nota). En una estela se explica que el circo (Domiciano) y el anfiteatro (siglo II) aún no existen en el 80.
- **Emerita:** el Anas tiene dos brazos y una isla; el puente es de 170 m con unos 20 arcos, acortado (con nota). Se añaden el circo (más de 400 m en la realidad), el acueducto de Los Milagros (granito y ladrillo, tres pisos, fecha discutida) sobre el Albarregas y el «templo de Diana», rebautizado como templo del culto imperial, con nota sobre el pórtico de mármol del foro.
- **Carthago Nova:** cinco colinas (Polibio X), con el teatro excavado en la ladera (gradas hacia la colina), y el foro con su Capitolio.
- **Corduba:** el puente del Betis (Vía Augusta), el teatro augusteo, el foro de la colonia y el gran templo del culto imperial (fecha discutida, Claudio o los Flavios).
- **Gades:** el teatro de Balbo y la Neápolis, que Estrabón llama Dídime, y el Herakleion de Melqart, sin estatua, con el fuego perpetuo y las dos columnas de bronce. Una nota aclara que el templo real estaba en Sancti Petri.
- **Barra de objetos** (módulo «LA BARRA DE OBJETOS», objeto `HBAR`, estado `state.hb`). Ojo: `HB` ya lo usa la animación del caballo.
  - Nueve casillas abajo (en móvil, arriba). Se eligen con la rueda o las teclas 1-9 y se usan con R o con el clic derecho; en el móvil, tocando la casilla elegida.
  - Casillas: antorcha, tablilla de cera, bolsa, odre, estrígilo, caballo, alas, itinerario o periplo, y amuleto (en Roma, las figurillas de los Lares; en Atenas, la ramita de espino o la laminilla órfica).
  - Cómo se consiguen (`hbGive`, `hbTick`): la tablilla, en la primera lección (`startQuiz` envuelta); en cada pregunta, los apuntes tachan una respuesta falsa si la Sophía es menor que 4. El odre y el rollo, en el primer destino (el rollo solo si se llega por mar). El estrígilo, en las termas o la palestra.
- **Espíritus** (módulo «LOS ESPÍRITUS», `state.sp`).
  - Presencias pálidas (`spTick`): en Roma, de noche en Maius si no se ha hecho el rito de las Lemurias (`cultz().lem`); en Atenas, en Antesterión si no se ha hecho el rito contra las Keres. Casi no se ven sin antorcha. Si te tocan, −1 Eusébeia o Pietas.
  - `spMenu` (amuleto): en Roma, el Genio o la Juno el día del cumpleaños (`sp.bd`, de 1 a 60) y los Manes en Februarius. En Atenas, el Agathós Daímon a diario, la cena de Hécate en luna nueva (primer día del mes) y el rito de las Keres (`spKeres`).
  - Objetos en el mapa (`spSetup`, prefijo `sp:`): tres altares de los Lares de las encrucijadas en Roma (Compitalia en Ianuarius) y un hekataion de Hécate junto al ágora.
- **Mejoras visuales 2** (módulo «MEJORAS VISUALES 2», objetos `VIS` y `DOF`):
  - **Luna con fases:** uniforme `mph` en el shader del cielo; `visMoonPhase` vale `cultDia().i*0.125` (Kalendas: luna nueva; Idus: luna llena).
  - **Niebla según la hora:** `updateSky` envuelta; ajusta near y far (bruma al alba, polvo dorado al atardecer, noche cerrada). No actúa si `CAV.ovr` o `FZ.ovr`.
  - **Ventanas encendidas de noche:** un InstancedMesh sobre las fachadas de los `footprints` con `house`.
  - **Incienso:** `pfx` en los lararios (`CULT_OBJS`), los compita y el hekataion.
  - **Desenfoque en el modo foto:** BokehPass; botones «Desenfoque» y «Enfocar» (`dofFocus` lanza un rayo al centro de la pantalla). `gfxRender` le da prioridad mientras está activo.
  - **Sombras de contacto:** SSAOPass dentro de la iluminación realzada; opción `ao` del menú (localStorage `nostos-ao`).
- **El tiempo** (módulo «EL TIEMPO», `WX_T`, `WXS`, `state.wx`):
  - **Tipos y cambio:** sol, nubes, niebla (solo por la mañana), viento, lluvia, tormenta, calor y nieve. Se eligen con pesos según el mes (`wxPick`) y duran unas horas de juego.
  - **Menú:** la opción «Tiempo» (`wxCycle`) lo fija o lo devuelve a automático (`state.wx.man`).
  - **Aspecto:** `updateSky` envuelta (cielo gris, menos sol, niebla más cerrada). Las partículas de lluvia (LineSegments) y de nieve (Points) siguen a la cámara. Hay sonido de lluvia y truenos sintetizados, relámpagos y arco iris al escampar. El HUD añade el tiempo a la hora.
  - **Juego:**
    - La lluvia apaga la antorcha y no deja encenderla (envoltura de `toggleTorch`).
    - El barro y la nieve frenan (`wxSpeed` en la línea de velocidad).
    - Tras unas 3 horas de juego al sol con calor, cansancio que se quita bebiendo del odre.
    - Con tormenta no se zarpa (envoltura de `sail`), y en invierno el pasaje cuesta la mitad más (envoltura de `fareOf`; mare clausum).
    - Con tormenta se disuelve la Asamblea (`pg:asamblea`).
    - Granja: `farmRain` es cierto si llueve y falso si hay sequía.
  - **Sequía:** 6 días sin lluvia; contador en `newDay`. El rito para pedir lluvia aparece en el amuleto (`wxRite`): Zeus Ombrios en el Himeto (Pausanias I 32, 2) o el aquaelicium (Festo; Petronio 44).
- **Para qué sirven los objetos** (módulo «PARA QUÉ SIRVEN LOS OBJETOS», `uxz`, `uxTick`):
  - **Antorcha:** se gasta. Cada una dura unas 3 horas de juego (`hb.burn`); empiezas con 3 de repuesto (`hb.antor`); se compran 2 por 1 moneda con la bolsa.
  - **Ladrones de noche:** sin antorcha, en la ciudad, un 30 % por hora de juego, un robo por noche. Una ofrenda hecha ese día protege (`uxProt`). Fuentes: Juvenal III; Aristófanes, Las aves 493-498.
  - **Bolsa** (`hbBolsa` reescrita): limosna (+1 de piedad, una al día), antorchas, posca o vino aguado para el odre, y un guía (2 monedas) que te lleva a `nextTarget()`.
  - **Odre:** su contenido está en `hb.odreC`. El vino o la posca quitan el freno de la nieve durante 2 horas (`WXS.warm`). En los viajes por tierra de 2 o más días (envolturas de `sail` con `land` y de `gateTravel`) se bebe un trago; sin agua llegas agotado.
  - **Estrígilo:** si lo usaste ayer u hoy, cada lección nueva da +1 moneda (envoltura de `answer`); si llevas 4 días sin usarlo, aviso de que hueles a sudor.
  - **Tablilla:** notas propias (`hb.notas`, con un textarea que corta la propagación de las teclas) y el álbum de las inscripciones leídas (`state.places`).
  - **Periplo o itinerario:** `hbRollo` muestra las rutas, los días, los precios y los peligros (el Malea según Estrabón VIII 6, 20; los piratas; el mar cerrado). Con él, los pasajes cuestan un 10 % menos (envoltura de `fareOf`).
  - **Amuleto:** ofrenda en una herma (Atenas) o a los Lares Viales (Roma); protege ese día.
  - **Alas:** visibles en la espalda en tercera persona (`uxWingMesh`, hijo de `AVATAR.walk`; aletean). El derretimiento por subir demasiado (`FLY.melt`) ya existía.
- **Tejados** (módulo «TEJADOS Y CORNISAS», `RF`):
  - `rfSetup` (1,5 s después de las otras preparaciones) hace una rejilla de 16 m con las cajas de todas las mallas opacas. Quedan fuera: personas, avatar, caballo, mallas transparentes o Basic, y las de más de 300 m, como el terreno.
  - `rfFloor` sustituye a `floorAt` en la gravedad: si estás 0,9 m o más por encima del suelo normal, un rayo hacia abajo encuentra la superficie.
  - `tryMove` pasa a `rfMove` si `RF.onRoof` o si estás 2,6 m o más por encima: no usa las paredes 2D, pero sí un rayo horizontal (`rfWall`). `flyMove` también usa `rfWall`, así que ya no se atraviesan edificios volando.
- **Ayuda** (módulo «AYUDA SIN LLEVAR DE LA MANO», `MTR`; ojo, `MT` ya existía; estado en `state.mt`):
  - **Pedagogo con G** (en el modo Historia, G sigue siendo «llévame») o con el botón «?» en el móvil. Es Zópiro en Atenas (Platón, Alcibíades I 122b) y Antíoco en Roma.
  - **Pistas en tres niveles por objetivo** (`asks`): la idea, la dirección y distancia, y una columna de luz dorada (`mtBeacon`).
  - **Objetivo** (`mtGoal`): el paso de «Primeros pasos» pendiente; si ya están todos, la persona más cercana del camino elegido.
  - **Tres caminos** (`MT_PATHS`): se preguntan a los 25 s de juego libre.
  - **Ofrecimiento si estás perdido:** sin progreso (`mtSig`) durante 90 s (ayuda «mucha») o 180 s («poca»), y habiendo caminado al menos 80 m. Si dices que no, 10 minutos de silencio.
  - **Tras dos fallos en la misma pregunta**, otra explicación (envoltura de `answer`).
  - **Tablón de anuncios** (`mt:board`) junto a los Rostra o en el ágora: encargos fácil, medio y difícil.
  - **Menú:** opción «Ayuda» con los valores mucha, poca o solo si la pido.
- **Trepar** (módulo «TREPAR», `CLB`): en `tryMove`, una pendiente por encima del límite (1,15, o 2,2 con Areté 8 o más) ya no bloquea; frena hasta un 20 % (`clbSlow`). Con el caballo sí bloquea. Polvo y piedrecitas con `pfx`; el avatar se inclina (`rotation.x`); en las bajadas de más de 1,4 de pendiente se resbala mientras te mueves. Cada 30 m de desnivel, +1 de Areté (máximo 3 al día, `state.clb`).
- **Mapas naturales** (módulo «LA NATURALEZA ENTRE LAS CIUDADES»):
  - **Destinos:** cinco nuevos en `GREECE_DESTS` (citeron, nemea, liceo, tempe, parnaso) y cuatro en `ROMA_DESTS` (nemi, soracte, clitumno, sila). Coordenadas en `MED_POS` y `MED_POS_RO`, entradas en `SIMPLE_GR` y `SIMPLE_RO` con `extra` (bosque `NAT_FOREST`, cuevas, fuentes `natSpring`, altar de ceniza, hornos de pez, ríos, cañas).
  - **Caminos:** los `WORLD_LINKS` se parten para intercalar los nuevos mapas, y `homeGate` tiene citeron, soracte y nemi.
  - **Animales salvajes** hechos con primitivas (`WILD` y `wildBuild`, con envoltura de `animal`): ciervo, jabalí, lobo, oso, liebre y buey blanco. Sus textos están en `FAUNA_INFO`.
  - **Ninfas y divinidades** (`NAT_NY`, creadas en `natSetup`, prefijo `nat:`): Esfragítide, Nemea, Siringe, Dafne, Coricia, Egeria, Feronia, la náyade del Clitumno y Silvano. La primera ofrenda da +1 Sophía y +1 Eusébeia.
- **Segunda tanda de mapas de transición:**
  - **Grecia:** pentelico (Atenas–Maratón), eta (Delfos–Termópilas), achelous (Dodona–Calidón), taigeto (Esparta–Itome) y escironides (Megara–Corinto).
  - **Italia:** ciminia (Roma–Etruria), caudium (Samnium–Campania), lunae (Etruria–Liguria), padus (Emilia–Venetia) y rubico (Umbría–Emilia).
  - **Ojo con los nombres:** los identificadores achelous, padus y rubico evitan chocar con los lugares `aqueloo`, `eridano` y `rubicon`, que ya existían.
  - **Piezas nuevas:** `natBlocks` (cantera), `natHives`, `natPyre` y `natPoplars`.
- **El camino en los mapas de transición** (`NAT_ROAD`, que envuelve los `extra`, y `NAT_TRAV`):
  - **En Grecia:** herma de Hiparco en el Pentélico y el Citerón; montones de Hermes; fortín de Énoe en el Citerón (Tucídides II 18-19); posadas (pandokeîon) en Nemea, el Tempe y el Aqueloo (Aristófanes, Las ranas 549-578).
  - **En Italia:** miliarios en todos los mapas; tumbas junto a la Vía Apia en Nemi y Caudio; posadas de Aricia y Caudio según Horacio (Sátiras I 5); la Vía Flaminia y el túnel del Furlo (76-77 d.C.) en el Soracte.
  - **Viajeros:** uno por mapa (`artPerson`, acción `nat:tr_<id>`), con frases basadas en las fuentes.
- **Mitos en su sitio** (al final del módulo de naturaleza):
  - **Fragmentos de Ovidio trasladados** a los mapas de transición: Acteón y Penteo al Citerón; Licaón y Calisto al Liceo; Dafne al Tempe; el diluvio al Parnaso; Hércules al Eta; Aqueloo a su río; Ino a las rocas Escironias; las Helíades al delta del Po; Egeria e Hipólito a Nemi. La Puerta Capena y Epidauro dejan de tener esos fragmentos.
  - **Seis esferas de sueño nuevas** (`NAT_EPIS`, con `push` a `EPISODES`): el león de Nemea, la pira del Eta, Pan y Siringe, Teseo y Escirón, Numa y Egeria, y César en el Rubicón.
  - **Animal nuevo:** `WILD.lion`, con melena (envoltura de `wildBuild`).
  - **Apariciones** (`natAppTick`): ménades en el Citerón en invierno de noche, Pan en el Liceo al atardecer y Ártemis con dos ciervos en el Taigeto de noche. Cada una tiene su ficha de fuentes, que se ve una sola vez (`state.nat.ap_*`).
- **Los doce trabajos de Heracles** (`HER_EPIS`, basados en Apolodoro II 5):
  - **Mapas de transición nuevos:** lerna (Argos–Mantinea), erimanto (Egio–Olimpia), estinfalo (camino nuevo Corinto–Mantinea) y tenaro (fondo de saco desde Esparta). Cada uno con su ninfa o figura (Amimone, el centauro Folo, Ártemis Estinfalia, una sombra en la cueva), fauna y viajero.
  - **Esferas, modo Atenas:** el león en Nemea; la Hidra en Lerna; la cierva en Egio; el jabalí en el Erimanto; Augías en Olimpia; las aves en el Estínfalo; el toro en Creta; las yeguas en Pela (Tracia no tiene mapa); Hipólita en Éfeso; Cerbero en el Ténaro.
  - **Esferas, modo Roma:** Gerión en Gades y las Hespérides en Cartago.
- **La guerra en el horizonte** (`WAR_A`, `WAR_R`, `warSetup`, prefijo `war:`; la primera conversación da +1 Sophía):
  - **Atenas:** tabla con la Paz del Rey (paráfrasis de Jenofonte, Helénicas V 1, 31); un veterano del Lequeo y de los Muros Largos; un peltasta tracio de Ifícrates; una refugiada de Regio (Diodoro XIV 106-112); un marino chipriota con lo de Evágoras.
  - **Roma:** la madre de un legionario de Agrícola en Britania (Tácito, Agrícola 22); un veterano de la X Fretensis junto al Templo de la Paz (Josefo); un mercader de Britania en el Emporio (Juvenal IV 141; Estrabón IV 5, 2; Tácito, Agrícola 21); el rumor del falso Nerón (Dión Casio LXVI 19, 3).
- **Pettéia y latrunculi** (módulo «PETTÉIA Y LUDUS LATRUNCULORUM», `TT`, `TT_SC`, `ui='board'`):
  - **Reglas:** reconstruidas. Movimiento de torre y captura por custodia. IA codiciosa (capturas, riesgo, amenaza).
  - **Escenarios del modo Atenas:** partida libre, Maratón, Termópilas (aguantar; Efialtes en el turno 12), Salamina y el Lequeo (hoplitas lentos).
  - **Escenarios del modo Roma:** partida libre, Cannas, Pidna (terreno quebrado) y Alesia (aguantar).
  - **Maestros:** Arquelao (inventado) en el ágora; Frontino (licencia del juego) junto a la Basílica Julia, donde había tableros grabados en las escaleras.
  - **Recompensa:** la primera victoria de cada escenario da +1 Lógos y +1 Sophía (`state.tt.w`).
- **Veinte batallas por modo** (generadas con un script de Python a `TT_SC` y `TT_LIST`; solo batallas anteriores al año de cada modo):
  - **Atenas:** Maratón, Termópilas, Salamina, el Lequeo, Hímera, Platea, Mícala, Eurimedonte, Pilos, Delio, Anfípolis, Mantinea (418), el Gran Puerto de Siracusa, Cícico, Arginusas, Egospótamos, Cunaxa, Nemea (394), Coronea y Cnido.
  - **Roma:** Cannas, Pidna, Alesia, el lago Regilo, las Horcas Caudinas, Heraclea, Milas, las Égates, Trasimeno, el Metauro, Zama, Cinoscéfalas, Aquae Sextiae, Carras, Farsalia, Accio, Teutoburgo, Boudica, Bedriaco y Jerusalén.
  - **Campos nuevos de cada escenario:** `h` (qué pasó de verdad) y `ev.side` (refuerzos propios, como en Cícico y Aquae Sextiae).
- **Los caminos, más vivos** (módulo «LOS CAMINOS, MÁS VIVOS», `RD`, prefijo `rd:`; se aplica a los mapas de `RD_MAPS` usando las rutas de `GATES_W` con `from` igual al mapa):
  - **Firme:** calzada romana con bordillos, o rodadas griegas (`rdStrip`, que sigue el terreno).
  - **Tráfico** en ida y vuelta por cada ruta: carro de bueyes y recua en los dos modos; en Roma, además, correo a caballo, litera y soldados; en Grecia, peregrinos y rebaño.
  - **Paradas y control:** abrevadero (rellena el odre y entra en `PLACES` como `fuente_<id>`); tumbas con epitafio (Frasiclea y Creso; Claudia y NFFNSNC); mutatio en seis mapas romanos; aduana (portorium) en Luna y el delta del Po; peripolo de frontera en el Citerón y el Pentélico.
  - **Campo:** un campo con dos campesinos que cambia de color según el mes (arar, verde, siega, rastrojo).
  - **Peligros:** bandoleros (15 % cada 2 horas de juego, uno al día, se evitan a caballo o con protección) y perros pastores junto a los rebaños.
  - **Sonido:** cigarras de junio a septiembre, de día; ranas junto al agua por la noche.
  - **Extras:** el trofeo de Maratón y un viajero de Gades con un vaso de Vicarello.
- **La ciudad, más viva** (módulo «LA CIUDAD, MÁS VIVA», `CY`, prefijo `cy:`):
  - **Minijuego de destreza** (`cyMini`, aguja y zona buena), con pago una vez al día. Oficios: el alfarero (figuras rojas) y el herrero en Atenas; el panadero (Eurísaces y el pan sellado) y la fullonica (Vespasiano y «pecunia non olet») en Roma.
  - **Atenas:** klērōtḗrion (Aristóteles, Constitución de los atenienses 63-66), cambista y la fuente de las Nueve Bocas (rellena el odre).
  - **Roma:** centúnviros (Plinio VI 33), Res Gestae junto al Mausoleo, grafitis de Pompeya en paráfrasis (CIL IV 1904, 8408, 429 y 1842), escuela al aire libre (Marcial IX 68), forica (Marcial XI 77; Séneca, Cartas 70, 20), castellum aquae, argentarius y apuestas en el Circo (Plinio IX 6).
  - **Roma de noche:** carros por las vías de `ROADS` (Juvenal III 236-238) y una patrulla de vigiles.
  - **Ambiente:** rumor de ciudad en los dos modos.
- **Zurrón y objetos del viaje** (módulo «EL ZURRÓN Y LOS OBJETOS DEL VIAJE»):
  - **Barra configurable:** `state.hb.bar` (9 claves; `hbSlots` sustituye a `HB_ITEMS` en la barra). El zurrón se abre con I o desde el menú (`objZurron`).
  - **Contexto** (`objContext` y `OBJ.ctx`): la casilla útil brilla en verde (odre junto al agua, antorcha de noche, tablilla junto a una estela sin leer, estrígilo en la palestra, amuleto junto a un altar, exvoto en un Asclepieo, siringa junto a un rebaño). Si el objeto está en el zurrón, aparece una pista.
  - **Objetos nuevos:** pétaso (el calor cansa la mitad), capa (la lluvia frena menos), cayado (trepar más deprisa), siringa (calma perros; de noche, ninfas), aceite (necesario para el estrígilo; contador en `hb.cnt`), tésera (viajes un 20 % más baratos), óbolo (Caronte, `hd:caronte`), rama dorada (`fi:rama`), tortas de miel (Cerbero), pinákion (jurado con pago en el klērōtḗrion), diploma (viajes por tierra gratis en Roma), anillo de sello, exvoto (Epidauro o isla Tiberina), lira y honda.
  - **Cómo se consiguen:** comprando con la bolsa, de los pastores de los caminos, de los viajeros (la tésera), de Siringe, de la sombra del Ténaro, o automáticamente por ciudadanía o Fama.
  - **Encargo:** dar agua del odre a los viajeros (+1 Eusébeia, +1 Kléos).
- **El campo** (módulo «EL CAMPO», `RCX`; ojo, `RC` ya existía; estado en `state.rc`):
  - **Caza:** botón en `faunaTalk` para liebre, ciervo y jabalí en los mapas de transición. Minijuego `cyMini`; vender da 2, 4 o 6 monedas.
  - **Pesca:** pescador en los mapas con agua (`RC_FISH`).
  - **Recolección por estaciones y herbario:** `RC_HERB`; la miel da una torta.
  - **Fiestas rurales en su mes** (`RC_FEST`): Dionisias rurales y la trilla en Atenas; Parilias, Terminalia y Vinalia en Roma.
  - **Piezas en cada mapa:** árbol sagrado con cintas, o mojón de Término en algunos mapas romanos; carboneros; mirador en la cumbre (`RC_VIEW`); ruinas (`RC_RUIN`); una moneda perdida por mapa.
  - **Clima de montaña:** `wxPick` envuelta (más nieve en invierno, niebla matinal).
  - **Fuentes que se secan** en julio y agosto (50 %).
- **Lebadea:** mapa nuevo entre Tebas y el Parnaso, con el río Hercina, dos fuentes (Olvido y Memoria) y la cueva de Trofonio (`rc:trofonio`, gasta 2 tortas; Pausanias IX 39).
- **Para aprender y enseñar** (módulo `edu`, estado `state.edu`; entradas nuevas en el menú de juego):
  - **Códice** (tecla C): todo lo visto, con buscador (lugares, lecciones, herbario, batallas, ninfas, objetos, animales), línea del tiempo de las batallas y **logros** con nombre antiguo (`LOGROS`, comprobados cada 3 s en `eduTick`).
  - **Accesibilidad** (`ACC`, en `localStorage` `nostos-acc`): botón 🔊 de lectura en voz alta en cada diálogo (speechSynthesis, es-ES) y opción de lectura automática; letra grande; fuente Atkinson Hyperlegible (Google Fonts); alto contraste; modo ligero (pixel ratio 1, sin sombras).
  - **Panel del profesor**: resumen del progreso, código de partida, informe descargable (.txt), preguntas propias del profesor (`localStorage` `nostos-preguntas`) y repaso de 5 preguntas mezclando lecciones aprendidas y preguntas del profesor.
  - **Música antigua**: lira sintetizada. Epitafio de Seikilos y un fragmento del himno délfico a Apolo, **aproximaciones simplificadas de transcripciones modernas** (y posteriores al 386 a.C.: se avisa en el modo Atenas); modos dorio, frigio y lidio con la opinión de Platón (República III 398e-399c) y de Aristóteles (Política VIII 1342b).
  - **Comercio entre ciudades** (`TRADE`): cada mercancía es barata en su tierra de origen; precios con estación; carga 8 (16 con caballo); piratas en el Egeo (modo Atenas, 15 % al navegar con carga) y portorium al vender (modo Roma).
  - **Sucesos en la ciudad** (`EV_A`/`EV_R`): invitación a simposio o cena, testigo, barco con noticias, incendio con los vigiles, préstamo a un vecino (que puede no devolverlo).
  - **Plagas en la granja** (envoltorio de `farmDay`): langosta, tizón (con las Robigalia, Ovidio, Fastos IV 901-942), sequía y granizo (vigilantes del granizo de Cleonas, Séneca, Cuestiones naturales IV b 6); la piedad reduce la probabilidad. **Opcionales y desactivadas por defecto** (decisión del usuario): se activan o desactivan con un botón que aparece en cualquier diálogo de la granja propia (`f.plagas`).
- **Paredes sólidas en todos los edificios** (`SEAL2`, `seal2Tick` en el bucle, `seal2Job` repartido en ~6 ms por fotograma): segunda pasada de colisiones tras `sealFootprints()`, que no veía lo construido después (destinos, aldeas, caminos, mapas de transición, casa, granja), los muros de menos de 3 m ni las columnas. Corta cada pieza vertical a la altura de la rodilla con rayos (perfil por geometría): puertas, arcos y porches quedan libres. Tramos → `addSeg`, bloques macizos → `addBox`, columnas → `addCirc`. No sella vegetación (`userData.veg`, puesto en `placeModules` para `T_*` salvo rocas y `V_*`, palmeras y árboles antiguos), muretes de piedra seca (`userData.low`), lo que se mueve (foto a 1 s y sellado a 2 s), lo invisible ni lo transparente. Nunca cierra el eje de un camino (donde un camino cruza un muro hay paso) ni encierra personajes u objetos con E. Se repite si cambia el número de hijos de la escena (como mucho cada 30 s). Pruebas: ningún camino ni personaje nuevo bloqueado; 30 de 30 muros nuevos no se atraviesan en cada modo.
- **Mirar con atención en azul claro** (`ATG`): lo que elige la mira brilla. Personas, dioses, animales y transeúntes llevan una capa azul translúcida y un halo (copias de sus mallas con `ATG.mat`/`ATG.rim`). Edificios y lugares llevan una caja azul con aristas gruesas sobre su planta (busca la huella por nombre y, si no, la más cercana a menos de 30 m). Objetos y carteles llevan un anillo en el suelo. Los candidatos de `atCands` llevan `obj` (el `g` de cada cosa); `artPerson` guarda su figura en el objeto E.
- **Población** (`POP`, `pop:`): Lisícrates, escribiente junto a los Héroes Epónimos (Atenas), y Tito Apronio, escriba del Tabularium (Roma). Dan cifras con su margen y sus fuentes (Hansen, Scheidel, Res Gestae 15, catálogos regionarios, Juvenal III 62) y desbloquean la entrada «Población» del códice.
- **Roma frente a las posiciones reales** de 36 monumentos (latitud y longitud de los restos, ajuste de semejanza por zonas): el Foro y el Capitolio están bien. Se han movido el Ara Pacis (al lado oeste de la Vía Flaminia), el obelisco del reloj solar (a 110 m al oeste del Ara), el Lupercal (al pie del Palatino, bajo la cabaña de Rómulo), la Roca Tarpeya (en el borde sur del Capitolio) y la Casa de Augusto (entera sobre la cima). El Aventino y el Emporio siguen comprimidos hacia el norte por el trazado del río.
- **Terreno**: ya no se levantan ínsulas donde el desnivel bajo la planta pasa de 4 m, ni domus en los destinos romanos donde pasa de 3 m en toda la planta. Las herramientas de auditoría (`terraudit.js`, `shots.js`) están en el scratchpad de la sesión.
- **Otros arreglos**: estatuas con proporciones humanas (de lejos parecían gallinas); fuera el ruido continuo de la ciudad (solo golpes sueltos de carros de noche en Roma); los animales eligen destinos al mismo nivel que su sitio y ya no trepan.
- **Vestuario** (`VEST`, `state.vest`, menú «Vestuario»): túnica, manto, color del manto y de la túnica (tintes con precio: sin teñir, pardo, glasto, azafrán, rubia, púrpura de Tiro), pelo, corona y, en Roma, calzado y anillo. Cada pieza se compra una vez y se ve en tercera persona (la corona es una pieza propia, `vestCrown`). Reglas: en Atenas, ropa libre para todos (Pseudo-Jenofonte 1.10); en Roma, toga, estola y calcei solo para ciudadanos (`fxEsCiu`); el clavus y el anillo de oro, de caballeros, y la corona de laurel, del triunfo, no se pueden comprar; las coronas de olivo y de laurel de los juegos griegos solo se ganan. Con la púrpura, la melena espartana o la barba en Roma, la gente comenta. Las prendas aparecen en el códice.
- **Zócalos automáticos**: la pasada `seal2Job` detecta las piezas fijas que quedan en el aire por su lado de abajo y les pone un zócalo de piedra hasta el terreno (cajas instanciadas con `chunked()`, como las casas; una malla única hacía caer el navegador en algunos equipos). Además, posadas, estaciones de posta, torres, bocas de cueva y gradas de cantera se apoyan en el punto más bajo de su planta.
- **Ambientación** (`AMB`, `amb:`, `ambSetup`, `ambTick`): detalles pequeños y documentados, cada uno con su ficha (también en el códice, sección «Ambiente»).
  - **Atenas:** hóroi del Ágora (IG I³ 1087-1088); hecateos junto a las puertas; «cenas de Hécate» en los cruces, solo en luna nueva (`cultDia().i===0`); corona de olivo (niño), cinta de lana (niña) y vaso de agua lustral (duelo) en algunas puertas; humo del Cerámico y de las forjas junto al Hefestión; pesas oficiales y losas del pescado.
  - **Roma:** miliarium aureum junto al templo de Saturno; 16 compita de los Lares; ropa tendida, macetas, toldos y rótulos en las ínsulas; mosaicos *cave canem* en las domus; la campana de las termas hacia la hora octava (Marcial XIV 163); gritos de vendedores (Séneca, Cartas 56).
  - **Mapas de naturaleza:** eras, chozas con redil, colmenas y exvotos en las fuentes; las fichas de los exvotos se crean en `ambSetup` porque `egxSetup` vacía la lista después de construir el mundo.
  - **Ambiente:** luciérnagas en las noches de verano, niebla al alba junto a los ríos, motas de polvo dentro de casa, golondrinas en primavera, flores de temporada, gallo al alba, perros y lechuzas de noche. La calima ya la pone el tiempo (`WXS.heat`).
- **Cámara:** tras un salto de más de 3 m va directa a su altura y nunca baja del suelo. Las pruebas que lanzaban el sellado de golpe (unos 12 s de bloqueo) hacían caer el renderizador por software de la máquina de pruebas; en el juego el sellado va por fotogramas.
- **Mirar con atención para todo lo interactivo:** cada objeto con E brilla (su figura `o.g` o, si no la tiene, las piezas de la escena a menos de 2,6 m de su sitio, `atGlowNear`; el anillo queda como último recurso) y recibe su definición (`atDescOf`). La definición sale, por este orden, de `AT_DEF` (escritas a mano, para lo que te lleva a otro sitio o empieza un juego: pirámide, faro, oráculos, Sibila, Atalanta/Camila, arcos del anfiteatro, maestros del tablero, granja, recolección), de las tablas de los módulos (`AMB_TXT`, `POP`, `NAT_NY`, `NAT_TRAV`, `RC_VIEW`, `RC_RUIN`), de `state.atDesc` (lo ya leído) o de una «prueba en seco» (`atProbe`): abre el diálogo de forma invisible con `toast`, `save`, `qAdd`, sonidos y temporizadores anulados, copia las primeras frases y restaura el estado, la posición, la interfaz, el diálogo y los objetos añadidos. Comprobado: 83 objetos en Atenas y 98 en Roma, todos con brillo y definición, y el estado igual antes y después.
- **Ambientación 2** (`AMB2`, `amb2Setup`, `amb2Tick`; fichas en `AMB_TXT`, acción `amb:`):
  - **Atenas:** pilares de Apolo Agieo, grafitos de «kalós», tablillas de maldición junto al Cerámico, pozos, ánforas selladas en el Pireo y telares con tejedora.
  - **Roma:** *Acta diurna* junto a los Rostra, popinas con *dolia*, librería del Argileto, molino con burro (beh `mill`), falo de la suerte (marcado como atestiguado sobre todo en Pompeya), y una litera con porteadores y un magistrado con lictores recorriendo el Foro.
  - **En las dos ciudades:** niños jugando (uno con aro), hilanderas, mendigos en las escaleras de los templos, gorriones que huyen si te acercas, musgo y hierbas al pie de las casas (`veg`).
  - **Costa:** redes, barcas varadas, secaderos y salinas.
  - **Campo:** prensas de aceite, vareo de la aceituna en otoño, cabreros con siringa (suena) y cuervos.
  - **Efectos:** abejas junto a las colmenas, moscas en el pescado y las popinas, charcos tras la lluvia que se secan poco a poco, y sonidos de taller (martillo, telar, muela).
- **Sonido de fondo, más limpio:**
  - el «viento» ya no suena siempre: solo en lo alto o fuera de las murallas, a ráfagas;
  - fuera el «murmullo» de ruido blanco del Ágora;
  - olas solo junto a la orilla;
  - nueva opción de Accesibilidad «Sin sonido de ambiente» (`ACC.noAmb`), que apaga viento, olas, cigarras, ranas, animales y talleres.
- **Móvil en vertical:** la barra de objetos va en columna a la izquierda, centrada en altura, y la brújula baja por encima de los botones para no tapar el título.
- v123 · Carga más rápida al elegir Atenas o Roma. `buildIslandMesh` calculaba 5 alturas (`islandH`) por vértice para la pendiente; ahora calcula una y saca la pendiente de los vértices vecinos de la malla. El terreno lejano bajo la ciudad (`buildTerrain`) usa 5×5 muestras en vez de 9×9 para quedar por debajo del cercano. En la máquina de pruebas (render por software, muy lenta): Atenas de 18,9 s a 10,2 s; Roma de 18,1 s a 12,4 s. Medidor `PROF` solo con `#debug` (marcas en `bootWorld`, `__d.PROF()`); lo que queda en Roma: `buildTerrain` ~2,6 s, `buildIslandMesh` ~2,3 s.
- v124 · Pantalla de carga con barco: trirreme ateniense (ojos en la proa, espolón, remos) o corbita romana (cuello de cisne en popa, artemón) que navega hacia El Pireo / Ostia mientras se construye el mundo. `buildWorld`/`buildRome` se convirtieron en listas de etapas (`bwSteps`, `romeSteps`); `bootWorld` las ejecuta con `ldRun` en tandas de ~90 ms, cediendo para que la pantalla se dibuje. Los pesos salen de la última carga (localStorage `nostos-carga-<modo>`) o de `LD_W`. Panel fijo abajo (`#ldBox`), se oculta solo al terminar. Depuración: `__d.LD()`, `__d.ldDemo(p)`.
- v124 · Teatros romanos (`theatre`): la huella era un rectángulo sin girar, desplazado al lado contrario en los teatros con `rot:π` o `±π/2`, y `destHouses` metía casas en la cávea (Neápolis, Tarraco). Ahora es un círculo `r:R1+1` en el centro. Escena de ladrillo (`RTEX.brick`) con cornisa de mármol en vez de caja blanca. En ladera (Verona, Lugdunum, Carthago Nova) subestructura de piedra bajo cávea, orquesta y escena hasta el punto más bajo del terreno.
- v125 · Mar abierto (módulo `SW`, solo modo Atenas por ahora). Barca sin dueño amarrada en el Pireo (`swMoorOf`: el punto de agua más cercano a `PORTS[id]`). Se sube con E y se rema con WASD hacia donde se mira; a 110 m del amarre se sale a mar abierto. Tramos de 700 m en un corredor lejano (x de Creta, z = −16000 − k·2000): golfo Sarónico (Pireo, Egina, Salamina de adorno), mar de las Cícladas (Delos, Naxos, Melos, roca de Nereo, palacio de Poseidón en el fondo, pecio) y mar de Creta (Creta). Al cruzar el borde norte o sur se pasa al tramo vecino (+2 h); junto a una isla, E = desembarcar (`swLand` → `PORTS[id]`; la barca queda amarrada allí, `swz().at`). Lejos de la costa, E = tirarse al agua; Espacio mantenido = bucear (aire 30 s; sin aire, «una nereida» te sube). La barca reutiliza `BOAT` con `BOAT.sea` (envolturas de `boatTick`/`boatExit`); `floorAt` devuelve `SW.BED` (−38) en el corredor; `checkZone` se omite allí y `regionName` da el nombre del tramo. Misión de Eudoro (barquero, inventado): al volver al Pireo por primera vez tras salir al mar aparece y propone el trato → Nereo (Hesíodo, Teogonía 233-236; Apolodoro II 5.11) → anillo de Minos en el palacio (Baquílides 17; Pausanias I 17.3; palacio en Egas, Ilíada XIII 17-31, ubicado en las Cícladas como licencia), clavo de Talos en la playa de Creta (Apolonio IV 1638-1688; Apolodoro I 9.26) y flor de la corona de Ariadna en Naxos (Ovidio, Fastos III 459-516; Higino, Astronomía II 5) → 15 óbolos y la barca es tuya. Códice: «Mitos del mar». Pendiente: Roma (Ostia → Sicilia, África, Hispania) y más tramos (Asia Menor).
- v126 · Mar abierto también en Roma. El módulo `SW` ahora lee sus datos de `SWD[MODE]` (tramos, entradas, palacio, divinidad que informa, dueño, tesoros, puntos con explicación). Los tramos admiten salidas por los cuatro bordes (`n/s/e/w`). Roma (corredor en la x de Cartago): barca en el Emporio; mar de Ostia (Ostia y el Puerto, faro de Claudio, Neápolis, pecio) → al sur, estrecho de Mesina (Regium; Sicilia de adorno; Glauco en su roca, Ovidio, Metamorfosis XIII 904-968 y XIV 1-74; Escila, Odisea XII 73-100; Caribdis, remolino que arrastra y escupe la barca, Odisea XII 101-110; palacio de Neptuno en el fondo, licencia) → mar de África (Cartago) → al este, mar de Egipto (Alejandría y el Faro, Estrabón XVII 1.6). Al oeste de Ostia: mar de Cerdeña → mar Balear (Massilia, Emporiae, Barcino, Tarraco, Carthago Nova; Baleares de adorno) → al sur, Columnas de Hércules (Gades; Calpe y Abila, Estrabón III 5.5). Misión de Fulvio, barquero del Tíber (inventado): Glauco → caracola de Tritón en el palacio (Ovidio, Met. I 330-342; Eneida VI 162-174), rama dorada en Neápolis (Eneida VI 136-148, 190-211) y tira de la piel de buey de Dido en Cartago (Eneida I 365-368; Justino XVIII 5) → 20 sestercios y la barca. `swMoorOf` busca agua libre (`isFree`) hasta 420 m del puerto. El HUD indica el rumbo hacia los tramos vecinos cerca de los bordes.
- v127 · Mar Icario (Atenas), al este de las Cícladas (`cicladas.e`): Quíos, Éfeso, Samos, Mileto y Halicarnaso para desembarcar; Icaria de adorno; plumas flotando con la historia de Ícaro (Ovidio, Metamorfosis VIII 183-235; Estrabón XIV 1.19) y el anillo de Polícrates frente a Samos (Heródoto III 40-43 y 120-125). Nuevo decorado `plumas`.
- v128 · Golfo de Corinto y mar Jonio (Atenas). Del Sarónico al golfo se pasa por el díolkos: punto con paso (`deco.go`/`goT`) en ambos lados del Istmo, +5 h (Tucídides III 15, VIII 7-8; Estrabón VIII 2.1). Golfo: Cirra (Delfos), Calidón, Lequeo (Corinto), Egio; Istmo de adorno; Arión y el delfín (Heródoto I 23-24). Al oeste, mar Jonio: Corcira, Pilos; Ítaca y Cefalenia de adorno (Odisea XIII 70-125; Tucídides I 25.4). Puertos sin agua junto a `PORTS` (Lequeo, Cirra: `isl.port`): la barca queda «en el puerto», invisible, y al subir se sale directo al tramo (`swPortOf`).
- v129 · Egeo del norte (al norte del mar Icario, `icario.n`): Troya, Lesbos, Olinto, Estagira y Termópilas por mar; monte Atos, Lemnos y Samotracia de adorno; canal de Jerjes (Heródoto VI 44, VII 22-24), Hefesto en Lemnos (Ilíada I 590-594), Artemisio (Heródoto VIII 1-23; el bronce de 1928, anacronismo señalado). Al este, el Helesponto: orillas de Sestos y Ábidos, Bizancio al fondo; Hele (Apolodoro I 9.1; Ovidio, Fastos III 851-876), el puente de Jerjes (Heródoto VII 33-36, 56), Hero y Leandro (Ovidio, Heroidas 18-19; Museo; Byron 1810, anacronismo señalado).
- v130 · Mar Negro (Atenas), sin destinos: se explora. Desde el Helesponto, punto «Remontar el Bósforo» (+24 h, `deco.goMsg`). Ponto Euxino: Tracia, Rocas Cianeas (Apolonio II 549-606), Quersoneso Táurico (Heródoto IV 103; Eurípides, Ifigenia entre los tauros; Leucón y el trigo, Demóstenes 20.31-33), Bitinia, el nombre «Euxino» (Estrabón VII 3.6). Al este, «Hacia la Cólquide»: Sinope y Diógenes (Diógenes Laercio VI 20-21), el Termodonte y las amazonas (Heródoto IV 110; Apolodoro II 5.9), Trapezunte y los Diez Mil (Jenofonte, Anábasis IV 7.21-26), el vellocino (Apolonio IV 123-182), Prometeo en el Cáucaso (Apolonio II 1246-1259; Hesíodo, Teogonía 526-531). Arreglado: las cenas de Hécate fuera de luna nueva ponían `x=NaN` y la mira las elegía en cualquier sitio; ahora `r=0`.
- v131 · Mar Tirreno (Roma). Rutas: Ostia →O→ Tirreno del norte (Graviscas/Tarquinii, puerto de Luna sin agua → `port`, Genua; Elba; piratas tirrenos, Himno homérico a Dioniso y Ovidio, Met. III 582-691; mármol de Luna, Plinio XXXVI 14 y 48, Estrabón V 2.5) →S→ mar de Cerdeña →O→ Baleares. Ostia →S→ golfo de Neápolis («Crater»: Neápolis, Vesubio humeante, Miseno y Plinio el Viejo, Cartas VI 16 y 20; Pompeya, Suetonio, Tito 8.3-4, fecha discutida; Capri, Suetonio, Tiberio 40-43; Sirenusas, Estrabón I 2.12 y V 4.8; Paestum) →S→ islas Eolias (Eolo, Odisea X 1-79; Hiera/Vulcano, Tucídides III 88, Eneida VIII 416-453; Strongyle, Estrabón VI 2.10-11) →S→ estrecho de Mesina. Monte Circeo en el mar de Ostia (Odisea X; Eneida VII 10-24; Plinio III 57). Islas con `col` y `smoke` (humo animado en `SW.smoke`). Textos de Glauco y Fulvio actualizados a la nueva ruta.
- v132 · Mar Jonio y Adriático (Roma). Desde el estrecho, punto «Rodear la punta de Italia» (+24 h) → mar Jonio (Brucio y Crotón, Pitágoras, Ovidio, Met. XV 60-478; canal de Otranto, Plinio III 100-101; Brundisium por su puerto, Horacio, Sátiras I 5) →N→ Adriático (Ancona, Ariminum, desembocadura del Rubicón, bocas del Po y Aquilea; los cuatro sin agua junto a `PORTS` usan `port`). Historias: Rubicón (Suetonio, César 31-33), Ravenna (Suetonio, Augusto 49; Estrabón V 1.7), Faetonte y el ámbar (Ovidio, Met. II 319-366; Plinio XXXVII 31-42), aves de Diomedes (Ovidio, Met. XIV 483-511; Plinio X 126-127), «mar de arriba» (Livio V 33.7-8), Antenor (Livio I 1.1-3). «Desembarcar en» pone en minúscula el artículo del nombre.
- v133 · Cinco mares más en Roma, sin destinos (se exploran): mar de Sicilia entre el estrecho y África (Etna, Ovidio Met. V 346-358 y Diógenes Laercio VIII 69; Siracusa y Arquímedes, Livio XXIV 34, XXV 31, Cicerón Tusculanas V 64-66; Melita, Diodoro V 12, Estrabón VI 2.11, Hechos 28); Egeo al este del Jonio (Corinto, Pausanias VII 16, Estrabón VIII 6.23, canal de Nerón, Suetonio Nerón 19; Atenas, Plutarco Sila 14, Horacio Epístolas II 2.43-45; Delos, Estrabón XIV 5.2; Rodas y el Coloso, Plinio XXXIV 41; Éfeso, Estrabón XIV 1.22); mar de Siria al este del de Egipto (Cesarea, Josefo Guerra I 408-415; Tiro y Sidón, Plinio IX 124-141; Jerusalén y el triunfo, Josefo Guerra VI-VII, Arco de Tito como anacronismo; Chipre, Plinio XXXIV 2, Tácito Historias II 2-3); Océano al oeste de Gades (mareas, Estrabón III 5.8-9, César BG IV 29; Casitérides, Estrabón III 5.11; Britania y Agrícola, Tácito Agrícola 22; Afortunadas, Plinio VI 202-205); Ponto Euxino romano desde el Egeo por punto «go» (Tomis y Ovidio, Tristes III 10; Mitrídates, Apiano 22-23, Plinio XXV 5-7; classis Pontica, Tácito Historias III 47).
- v134 · Vida en el mar (módulo `SW2`, capa sobre `SW`). Periplo (L): cada historia leída (`sw2Read`) queda en `swz().per`, en el códice («Periplo») y en el panel del profesor (`eduReport.periplo`); completar un mar paga. Barcos (pescador, mercante con encargos entre puertos, trirreme/liburna) con textos de fuentes; piratas en Atenas que persiguen la barca (Isócrates, Panegírico 115). Viento del día con nombre antiguo (`sw2wind`), vela con Z (`SW.dvx/dvz` en `swRow`), tormentas: refugio a <60 m de costa o se pierde la carga. Libación antes de zarpar (Tucídides VI 32.1; Horacio, Odas I 3). Osa Mayor de noche (Odisea V 270-277). Encuentros (Leucótea, Tetis, Tritón, Proteo, sirenas → sueño de Ulises). Pecio con 3 ánforas en cada tramo, se venden en puerto; Escilias (Heródoto VIII 8) y ostras del Lucrino (Plinio IX 168). Rumbo conocido (U) entre mares y puertos ya visitados. Esferas de espuma turquesa (`SWORB`, las del caballo son doradas): +8 % de velocidad por nivel hasta 10; al nivel 10, cinemática de Afrodita/Venus que nace de la espuma y aclara que en realidad nació junto a Citera (Hesíodo, Teogonía 188-200); misión de tres regalos (manzana, cinturón bajo el agua, paloma) → bendición Euploia: con vela, viento siempre a favor (Pausanias I 1.3). Barca decorada: ojos en la proa (ojos de mármol del puerto de Zea), aflaston (Ilíada XV 716-717) o cuello de cisne, estatuilla protectora (Atenea / Neptuno, tutela: Ovidio, Tristes I 10.1-2); «Mirar la barca» lo explica. Remos de una pieza.
- v135 · Arreglos tras el vídeo de la usuaria. (1) Tinte azul en todo el juego desde la v125: `BOAT.sea` empieza como `undefined`, `swUnder(undefined)` hacía `classList.toggle('on',undefined)`, que *alterna* y encendía el filtro de bajo el agua para siempre. Ahora `uw` se fuerza a booleano y `SW.uw` empieza en `false`. (2) Ruido agudo constante (~5 kHz) en el campo: en `rdSound` el LFO iba conectado directamente a `g.gain`, así que «gain = 0» no apagaba nada (sonaba con amplitud 0,5 en cualquier estación y aun con el ambiente desactivado). Ahora el LFO modula una etapa `am` y `g` es el volumen real. Medido en Ilerda: −81 dB.
- v136 · Andamios del incendio del 80 (`urbScaffold`, `romaUrbPlus`): cada poste baja hasta el suelo que tiene debajo, y el andamio busca alrededor del punto previsto el sitio más llano de su planta (el del templo de Júpiter colgaba 18 m sobre la ladera sur del Capitolio); los escombros, cada uno a la altura de su suelo. Modo atención en el mar (envoltura de `atCands`): la barca, encuentros, barcos y piratas, esferas de espuma, regalos de Afrodita/Venus, ánforas (buceando) e islas y costas del tramo.
- v137 · Agua más realista (`WTR`, `wtrApply`, `waterSetup`): mapa de normales generado en un canvas (suma de ondas periódicas, sin imágenes externas), muestreado dos veces en coordenadas del mundo (escalas 14 y 37,5 m, desplazándose en direcciones distintas) para el oleaje; reflejo del cielo según el ángulo (Fresnel, color de la niebla del horizonte mezclado con azul, máximo 55 %); color más profundo, brillo del sol más concentrado (shininess 420). Se aplica al mar y a los ríos (`CARVE.rivers`). El oleaje se atenúa con la distancia para que no centellee.
- v138 · Guía de navegación (`SWNAV`, `navTargets`, `navTick`): flechas planas sobre el agua alrededor de la barca, con rótulo actualizable (nombre y distancia). En el puerto, «Mar abierto». En un tramo: puertos donde desembarcar, tramos vecinos (Norte/Sur/Este/Oeste) y pasos (`deco.go`). En dorado, el objetivo de la misión, de Afrodita o del encargo; si está en otro mar, el primer paso de la ruta más corta entre tramos (`navRoute`, búsqueda en anchura sobre bordes y pasos). Máximo 7 flechas; Y (o el botón «Guía» en táctil) las oculta, y se recuerda en localStorage `nostos-guia`.
- v139 · Mar en el modo Historia: «El cuaderno del naviero» (Atenas) y «Una carta de Neápolis» (Roma) terminan con un paso nuevo hacia la barca sin dueño (`go` como función: `swMoorOf('atenas').land`); Ctesón y Plinio la presentan, salir al mar es opcional y el texto final del capítulo lo recuerda.
- Guion del modo Historia: `docs/guion_historia_atenas.md` y `docs/guion_historia_roma.md`, generados a partir de los datos del juego (`STORY_ATENAS`, `STORY_ROMA`, `STORY_FIN_*`, nombres de NPC y lugares) en la v139. Si se cambian los capítulos, hay que regenerarlos.
- v140 · Interior de Creta (módulo `CRT`, modo Atenas). Tres tramos de tierra de 800 m en una franja lejana (x de Creta, z≈16000+k·2000) con relieve propio `crtH` (floorAt/terrainH envueltos): «El camino del Ida» (cipreses de Platón, Leyes 625b; Yuctas «tumba de Zeus», Calímaco; pastora del díctamo; arquero cretense), «El monte Ida» (cueva con escudos de bronce, altar, cabra Amaltea con un cuerno roto, viejo pastor; percusión de los curetes que sube al acercarse a <90 m y aviso del pastor a <40 m) y «La llanura de la Mesara» (ruinas de Festo con escalinata —disco de Festo marcado como anacronismo—, pared de las leyes de Gortina en bustrofedon con pregunta sobre herencias, río Leteo y plátano de Europa). Entrada: poste «El camino del Ida» en el mapa de Creta; bordes norte/sur pasan de tramo con fundido. La cueva de Maya (nacimiento de Hermes) va en el lago Estínfalo, al pie del Cilene (Arcadia, no Creta), con tortuga y frases de lira. Actos `crt:`.
- v141 · Cnosos rehecho para el 386 a.C.: ruinas del palacio a escala real (≈150 m, pad de r 112 en -0.30R,-0.26R), patio central 25×50, almacenes del oeste, muros arrasados a trozos con montículos de tierra, basas sin columnas (se quitaron las columnas rojas: eran la reconstrucción de Evans, marcada como anacronismo en la estela «El palacio que no se ve»). Ciudad griega viva al norte (`C.polis`): ágora, stoa, templo de Apolo Delfinio, ~26 casas, aldeanos, cambista con monedas del laberinto (`crt:cambista`). Cimientos de la casa de Rea en un bosque de cipreses (Diodoro V 66.1) y santuario de Deméter en Gipsades.
- v142 · Detalles de Cnosos (`knDetails`/`knTick`/`knAct`, actos `crt:`): pithos medio enterrado (Glauco en la miel), cuernos de consagración caídos, resto de fresco, sillar con hacha doble (labrys), niños jugando al Minotauro, cabrero y cabras entre las ruinas, fuego de pastores de noche, andreion (comedor común) con anciano, agéla de muchachos corriendo, viejo con la paradoja de Epiménides, alfarero (figurilla 1 óbolo → altar de Deméter, +1 Eusébeia; `state.knOf`), tratado Cnosos–Tíliso, pista de baile de Ariadna (Il. XVIII 590), ovillo rojo que lleva al sueño del laberinto, estela de Talos; sonidos de telar, cencerros y viento.
- v143 · Detalles del interior de Creta (`crtDetails`/`crdTick`/`crdAct`): camino — fuente con abrevadero, colmenas de barro con abejas y apicultora, arriero con mula y ánforas que recorre el camino, cabras salvajes (agrimi) en el Yuctas, montón de piedras con ofrendas (hermaion); Ida — iniciado en lana negra (Porfirio, VPyth 17), cabaña de pastor con quesos (Od. IX), águila de Zeus en círculos; Mesara — era con bueyes trillando, tumbas redondas (tholoi), templo de Apolo Pitio en Gortina, juez con pregunta (Código XI 26-31), toro blanco junto al plátano. Sonidos: agua, abejas, águila, trilla, ranas del Leteo. Altar de la cueva del Ida apoyado en el suelo.
- v144 · Modo Roma: cuatro destinos nuevos al final de ROMA_DESTS (no mueven los anteriores): `siracusa` (sea, net 'sic': templo de Atenea, teatro, anfiteatro, altar de Hierón, latomías y «oreja» como anacronismo de Caravaggio, tumba de Arquímedes, fuente de Aretusa; NPC Filón, mistagogo), `aetna` (tierra desde Siracusa: cono de ceniza con nieve y humo `isl3Smoke`, sandalia de Empédocles, boca de los Cíclopes, viñas; NPC Brontes), `caralis` (net 'sar': foro, nuraga, salinas con flamencos, anfiteatro; NPC Bodmilcar), `aleria` (net 'cor': estanque de ostras, colmenas de la cera, tumbas antiguas; NPC Cirno). Desembarco desde los tramos `siculum` y `sardum`; hubs nuevos en `landDests`. Actos `isl3:`. El `tint` de los destinos ya funcionaba; se oscureció el del Etna.
- v145 · Modo Roma: 33 destinos más (bloque `R3_DESTS`, empujados a ROMA_DESTS al cargar; configuración en SIMPLE_RO, personajes en `R3_NPC`, fuentes en `R3_SRC`, actos `r3:`). Italia (red 'it', con WORLD_LINKS y puertas de Roma para Ostia, Tibur y Praeneste): Ostia, Tibur, Praeneste, Capua, Cumas y Bayas, Pompeya sepultada, Tarento, Aquilea, Rávena, Mediolanum, Augusta Praetoria; Sicilia: Agrigento, Segesta; Acaya: Corinto, Atenas, Delos; Asia: Éfeso, Pérgamo, Rodas; Siria y Judea: Antioquía, Jerusalén (año 80, tras la destrucción); Chipre (Pafos), Melita, Cirene, Olisipo; Britania: Londinium y el campamento de Agrícola (año 80, Agr. 22); Germania: Colonia, Mogontiacum; Carnuntum (por tierra desde Aquilea), Salona, Cesarea de Mauritania, Cirta. Desembarco desde los tramos de mar (Egeo, Siria, Océano, Adriático, Sicilia). Ayudas: `r3Camp`, `r3Ruins`, `r3Lighthouse`, `r3Tower`, `r3Terraces`. La carga del mundo en Roma tarda más (≈23 s en SwiftShader).
- v146 · Modo Roma: 10 mapas de transición (`R4_DESTS`, SIMPLE_RO + NAT_NY + NAT_FA + RD_MAPS): Alpes Julios/Emona, Henna y Pérgusa, ruinas de Selinunte, Eleusis, Esmirna, Tiro, lago de Galilea, Eburacum, Augusta Treverorum, llanura de Zama. WORLD_LINKS nuevos (puertas a pie en ambos sentidos): Aquilea–Emona–Carnuntum (sustituye el enlace directo), Siracusa–Etna, Siracusa–Henna–Agrigento–Selinunte–Segesta, Corinto–Eleusis–Atenas, Éfeso–Esmirna–Pérgamo, Antioquía–Tiro–Galilea–Jerusalén, Londinium–Eburacum–Campamento de Agrícola, Massilia–Nemausus–Lugdunum–(Alesia)–Tréveris–Mogontiacum–Colonia, Cartago–Zama–Cirta, y en Hispania Tarraco–Barcino–Emporiae, Tarraco–Ilerda–Médulas, Corduba–Emerita y Corduba–Gades. `__d.GW()` devuelve GATES_W (ojo: `__d.GATES` es otra cosa).
- v147 · Lo que faltaba a los mapas nuevos de Roma (bloque r5): 11 esferas de sueño (`R5_EP`: Sibila de Cumas, Vesubio, muerte de Arquímedes, rapto de Proserpina, Zama, caída del Coloso, Belerofonte y Pegaso, Europa, Boudica, Espartaco, Deméter en Eleusis); segunda misión del barquero Fulvio (tras terminar la primera: copa del Alfeo en Siracusa, brida de Pegaso en Corinto, cinturón de Afrodita en Pafos, rayo del Coloso en Rodas; estado `swz().m2/it2`, objetos `r5:it:`, paga doble + 2 Kléos; `swOwnerTalk` envuelto); casas de tejado plano con pretil y escalera (`r5FlatHouses`) en Galilea, Tiro y Jerusalén, con estela. Pendiente: el modo Historia no tiene capítulos en los mapas nuevos.
- v148-150 · Carga: `padIndex` (allanamientos indexados por celdas de 48 m en `islandH`, mismo resultado) y relieve de los destinos de Roma en 8 tandas (`romaReliefChunk`, `ROMA_DEF`): Roma 21→15 s y Atenas 14,5→9,3 s en SwiftShader. QA: los mapas nuevos (`early:true` en SIMPLE_RO) levantan sus edificios antes que las casas y `destHouses` evita lo ocupado (`I.chkFree`); placas y espíritus reservan sitio; script de QA en scratchpad (`t_qa3.js`). Modo Historia de Roma: capítulo extra «Las historias de Tácito» (`STORY_EXTRA_ROMA`, se ofrece en el final; `state.story.extra/extraDone`). Profesorado: `state.mapas` (mapas visitados), informe y código ampliados (capítulos, mapas, esferas), «Hoja de la clase» que descodifica códigos y exporta CSV. Publicación: `.github/workflows/pages.yml` (GitHub Pages; hay que activar Pages → GitHub Actions), `construir.py` escribe la versión (`@@VER@@`) y `version.json`, aviso de versión nueva en web (`r7VersionCheck`). Documentos: `docs/publicar.md`, `docs/guia_docente.md`, guion de Roma regenerado.
- v151 · Provincias más propias: casas redondas de los britanos (`r8RoundHouses`) en el campamento de Agrícola, Eburacum y las afueras de Londinium; casas de terraza en Cirta y Zama; estelas que lo explican. Tercer tema de conversación para los 33 personajes de `R3_NPC` (`R8_T3`). Minimapa propio en los tramos del interior de Creta. Revisión de citas y fechas: Masada cayó en el 73/74 (corregido), Decébalo aún no es rey en el 80, Áquila de Corinto es real (Hechos 18; añadido a ROMA_HIST), tratado Cnosos–Tíliso = Meiggs-Lewis 42, tributo corso de 200.000 libras de cera (Livio XLII 7), Seplasia en Cicerón (Pis. 24), Batón en Dion LVI 16, Ptolomeo en Suetonio (Cal. 35). Pendientes de verdad: Lanciani y traducciones del contenido nuevo (en pausa).
- v152 · Revisión con la *Forma Urbis* de Lanciani (Synopsis y láminas 30 y 35; método y tabla en `docs/revision_lanciani.md`, herramientas `fit.py`/`fit2.py` en el scratchpad). Campo de Marte y centro dentro de 20-100 m tras el ajuste por zonas. Corregido: el Circo Máximo, que era este-oeste, girado `CIRC_A` = −0,349 rad (gradas, muro, espina, metas, cárceres, colisiones, público, `RFLATS` con 7.º valor de giro, cuadrigas en `updateRome` con `ROMA.circus.cr/CA`, auriga junto a las cárceres). Sin casas ni calzadas dentro.
- v153 (Lanciani, 2.ª revisión, `docs/revision_lanciani.md`): el Pórtico de Octavia, con Juno Reina y Júpiter Estátor, pasa de (−470,−90) a (−491,20), pegado al NO del Teatro de Marcelo, con `markRect` para su patio. Hércules Vencedor pasa a (−428,300), junto a la Porta Trigemina; se añade el Templo de Portuno en (−420,258) con su cartel `ro_portuno`; nueva zona llana en `RFLATS` [−410,250,58,95] y `markRect` para la plaza. Sin cambiar: Palatino estrecho (palacio, Casa de Augusto, Circo) y el río al sur de la isla, que debería torcer al este; ambas cosas son reordenaciones grandes que habría que proponer.
- v154: Palatino en `RHILLS` [40,195,160,82,34,0.7]; edificios: Tiberio (−45,150), palacio (95,215), Apolo (0,240), Casa de Augusto (−38,232), Gran Madre (−88,200), cabaña de Rómulo (−72,250); carteles `ro_apolo` (0,270), `ro_romulo` (−72,262), `ro_circo` (−165,350). Circo: C=(65,405) en `romaCircus` y en `RFLATS`; el color de arena de la arena (en `romaH`) ahora también gira. `SERV` …[175,620],[410,575],[440,440]… `markRect(40,198,290,150)`: sin ínsulas en la cima. Región «Palatino»: superD(40,195,180,108). Pendiente: la curva del Tíber al sur de la isla.
- v155: curva del Tíber. `RIV` …[235,-520],[350,-515],[470,-468],[580,-478],[700,-600]…; calle del Velabro por la orilla hasta (−445,640); `SERV` [−405,425],[−398,560],[−372,690]; Porta Trigemina en (−440,372); Pórtico Emilio fijo en x=−470, z0=650.
- v156 (templos por dentro): módulo TP antes de «EL INTERIOR DE CRETA». `tpRules()` asocia el nombre del templo (regex) con su dios, la estatua de culto (`lk` y material g/m/b/w/s), el tesoro (`tr`, `tk`: coins/vessels/tripods/arms/standards/votives/books/art), el sacerdote (`pr`, `pt`) y las fuentes (`src`). La primera regla excluye templos (Partenón, que ya lo tenía, Isis, Panteón, Segesta, Agrigento…). `romanTemple` hace la cella hueca, con puerta de bronce abierta, solo en los templos con regla; `temple()` griego decora la naos; `roundTemple` solo pone sacerdote (Vesta: vestal, sin estatua). Los sacerdotes se crean en el paso `tpSetup` y en `tpTick` para los mapas que se construyen después; `tp:` en `egxAct0`; ofrenda diaria (1 moneda) en `state.tp`. Depuración: `__d.TP()`, `__d.tpAct`.
- v157 (Atenas, `docs/revision_atenas.md`): con Judeich (fig. 9), Curtius y Kaupert y Travlos, `GATE_ANG.este` pasa de 0 a −0,6 (Diocares al nordeste; camino del Liceo rehecho) y `melitides` de 2,9 a 1,88 (suroeste, colina de las Musas). Pendiente: el Dípilon y el Cerámico (del noroeste, no del norte). Las fuentes nuevas están en el scratchpad, `atenas/src`.
- v158 (Ágora, Agora XIV lám. 5): Epónimos en AL(-82,37), altar de los Doce Dioses en AL(-55,-98) (también el sacrificio), TRIAL_H en AL(-65,60), fuente en AL(38,76), Ceca nueva (`enclosure`) en AL(64,80) con su cartel `ceca`, Tiranicidas en AL(-59,-26), cartel de las hermas en AL(-83,-135). Herramientas: `atenas/agora.py` y `atenas/ov.py` en el scratchpad.
- v159 (Dípilon y Cerámico): `GATE_ANG.dipylon` −2,62 y `sagrada` −2,70. `ACADEMY` fijo en (−1146,−1219); `DROMOS` (marco del camino Dípilon→Academia, usable con `gatePt`) para las tumbas, los túmulos, el cartel `ceramico` y la diosa de la Academia. Vía Panatenaica rehecha desde el Dípilon. Barrio `kerameis` en (−735,−470). Erídano: `ce=[SG.x-90,SG.z-70]` en `defineRiversGR`; la franja de agua de la Puerta Sagrada va en un `grp` girado `a2`.
- v160 (Acrópolis y Ágora): `AG` pasa de (−470,−330) a (−370,−330) (todo lo que usa `AL` se mueve); `ELEUS` en (−198,−175); se quita el punto fijo [−300,−185] de la Vía Panatenaica y el camino del Liceo arranca en (−228,−128). Ojo: las coordenadas absolutas del Ágora en notas anteriores (v157-v158) están ahora 100 m más al este.
- v161 (errores visuales del vídeo y las capturas):
  - Columnas tardías: `finishColumns` ahora solo dibuja las nuevas (`COL_DONE`) y `colsTick` la llama si hay pendientes. Antes todo templo construido después de la carga (el Bendideion del Pireo, los mapas que se levantan al llegar) se quedaba sin columnas y su entablamento flotaba.
  - Bendideion: `BEND` = cima de Muniquia +(10,−10), del lado de tierra, con explanada en `pirCarve`. Antes colgaba sobre la dársena.
  - Odeón: terraza a 8 m en `rawH`; la «ladera sur» se suaviza a su alrededor (`superD(165,100,52,62)`). Antes estaba medio enterrado y por el sur tenía muros de más de 25 m.
  - Sueño de la Academia: `DREAM.g` oculto salvo durante el sueño. Era la «caja gris» que flotaba en el cielo.
  - Casas: `courtyardHouse(...,keep)` busca un sitio más llano si la parcela tiene más de 2,5 m de desnivel, o no se construye. Las casas con nombre pasan `keep=true`.
  - `destHouses` deja libre la franja de las estelas junto a la llegada y no construye encima de ningún cartel.
- v162: cámara de diálogo (`TCAM`, `talkCamera()` tras `placeCamera0()`): al entrar en `ui==='dialog'` con un `focus` a menos de 8 m (no estelas), la cámara se coloca a 2,9 m de la persona, de tres cuartos, mirando a la cintura para que la cara quede sobre el cuadro; transición suave de ida y vuelta. Se desactiva con `SET.talkCam=false`.
- v163 (rendimiento): medido con `__d.REN().info` (prueba `t_perf.js`, M=roma para Roma).
  - **Culling por celdas** (`CULL`, `cullTick`): cada objeto de primer nivel se registra (800 por fotograma) con su centro y su radio, y se saca de la escena si la cámara está lejos: radio <1,5 m → 300 m; <6 → 750; <30 → 1500; si no, 2600. Se recalcula al cambiar de celda de 120 m o cada 1,5 s, usando la posición actual de lo que se mueve.
  - `scene.remove`/`scene.add` están envueltos para que lo que el juego borra no vuelva. No se registran las luces (ni los grupos que las contienen: cambiar el número de luces recompila los materiales), el cielo, `DREAM.g` ni los trozos instanciados.
  - Resultado en el Ágora: de 70.800 a 17.100 objetos en escena, de 49.500 a 9.500 que proyectan sombra y de 4.645 a 2.998 llamadas de dibujo. En el Pireo, de 1.651 a 638 llamadas.
  - `chunked`: celdas de al menos 420 m (Roma pasa de 19.333 a 10.579 grupos), `matrixAutoUpdate=false` y distancia ×0,7 en móvil (`CHUNK_FAR_K`).
  - Sombra del sol a 2048 (antes 4096 en escritorio). Personas y PNJ visibles hasta 150 m (antes 180).
  - Fusión de piezas estáticas (`MERGE`, `mgGroup`): escrita pero **apagada**. Ahorra solo un ~10 % de llamadas y en la prueba disparaba la memoria. Diagnóstico con `__d.mgDiag()` y `__d.mgSize()`.
- v164 (escenarios cuadrados, antes de `defineGates`):
  - `regionSquare(k)`: la ciudad usa el cuadrado de `INNER`. En Roma, `INNER` pasa a {0,−170,2800} justo antes de `buildTerrain` (antes Roma se cortaba en x=780 y no se llegaba a las puertas de Tíbur ni de Nemi). Los destinos de tierra firme usan 1,25·R; las islas, 1,4·R.
  - `edgeSlots(f)`: cada vecino por tierra (de `WORLD_LINKS`) va al lado que mira hacia él según `bearing`; si en un lado hay varios, se reparten. Las puertas quedan a 26 m del borde, porque el paso se corta a 20 (`tryMove`, `flyMove`, tejados; `sqClamp` en los destinos).
  - `sqMount`: montes más allá del borde, solo en tierra (el mar sigue siendo mar), con un paso abierto de unos 40 m en cada salida. Se aplica en `islandBase` y envolviendo `terrainH0` para la ciudad.
  - En tierra firme, fuera del círculo R el terreno ya no se empina (pendiente 0,06), así que todo el cuadrado es jugable.
  - En la ciudad, el camino de tierra va de la antigua puerta (`homeGate`) a la del borde.
  - El viaje sigue en `gateTravel`: días y coste, y llegada 14 m hacia dentro de la puerta opuesta. Por mar, puertos como antes.
  - Plano y minimapa: `regionBounds` cubre el cuadrado entero (el Pireo salía azul porque `MAPB` acababa en z=470). `buildMapBase` pinta los campos de `fieldAt` (Atenas), oscurece lo de fuera y marca el borde. `mapStale()` rehace la imagen si cambia el número de edificios (como mucho cada 15 s).
- v165 · Módulo VIDA (`VIV`, prefijo `v2`): corros de conversación con gestos; quejas si chocas corriendo y saludo por el nombre cuando ya eres conocido; los personajes principales respiran y se giran hacia ti; sucesos espontáneos de día (ladrón al que puedes atrapar, pregonero con noticias de 386 a.C./80 d.C., riña, mensajero); pájaros que huyen; sentarse con O (el tiempo pasa más rápido); vendedores de comida (1 óbolo/as, más velocidad 3 min) y trabajo de porteador de ánforas (3 monedas). Gente que carga ánforas y cestas. Pendiente: horarios por hora de los PNJ principales, sonido por zonas y pasos según el suelo.
- v166 · Rutinas y sonido por zonas (`RUT`, `rutTick`, `zsTick`). Horarios por hora para PNJ principales (`RUT_A`: dicasta, Aristófanes, cocinero, Manes, Lisias, armador, Pródico; `RUT_R`: Marcial y el cliente —salutatio al alba y termas a la octava hora—, Plinio en la Basílica Julia, Tácito, Quintiliano, vigil de ronda nocturna, mercader). Cambian de sitio solo si no los ves; si estás cerca y es corto, caminan. Al encontrarlos fuera de su sitio, aviso con la explicación y la fuente. Sonido: frases sueltas sintetizadas (formantes) desde donde hay gente, martillos junto al Hefestion / Subura, agua junto a fuentes, golpes de madera y voces en el puerto. Pasos sobre hierba en los campos del Ática.
- v167 · Salidas y caminos. (1) La malla cercana de la ciudad (Atenas y Roma) pasa 150 m del borde del cuadrado (`INNER.mesh`); antes los triángulos de la malla lejana (~116 m) asomaban sobre los pasos de las salidas como un monte sin colisión (Roma → Samnium, Picenum, Ostia, Tíbur, Nemi, Ciminia). (2) `drapeStrip()`: franjas que siguen el relieve; sustituye a losas planas largas que el terreno atravesaba: el *tratturo* de Saepinum, la Vía Emilia de Mutina y las lindes de la centuriación. Pendiente menor: la pista de un estadio (`noFlat`) en un destino del modo Atenas, x≈47960.
- v168 · Barrido visual automático en `herramientas/qa_visual/` (ver su LEEME): relieve visto≠suelo, objetos flotando/enterrados, vegetación, personas. Primer hallazgo arreglado: el bema de la Pnyx estaba a la altura nominal de la colina (45 m) y quedaba 5 m bajo el terreno real; ahora se asienta en `terrainH`. Ciudades de Atenas y Roma barridas; los destinos, pendientes.
- v169 · Barrido visual de los 142 destinos (`herramientas/qa_visual`). Arreglado: (1) árboles flotando sobre ríos excavados después de plantarlos (~30 destinos: Carnuntum, Londinium, Tempe, Padus…) → paso final `vegSnap()` que los posa en el suelo y quita los que caen en el agua; (2) carreteros de las salidas enterrados hasta 6 m tras `applyFlats` → también los repone `vegSnap()`; (3) relieve visto≠suelo en teatros y edificios excavados en ladera de los destinos (Olisipo, Cirene, Quíos, Corcira, Lebadea…): la malla de los destinos (6-8 m) no puede dibujar un corte estrecho → tras `applyFlats` el suelo físico de cada destino es la propia malla (`I.flatMesh`, `I.grid.H` sincronizado; `terrainH` no aplica `flatAt` ahí). Probado y descartado: ensanchar los allanamientos (dejaba objetos flotando 30 m). Pendiente menor: una figura suelta medio enterrada en Ténaro y Liceo (parece un personaje ambiental que se mueve).
- v170 · Suelo con detalle por zonas. (1) `terrainMat()` tiene sombreado propio (`terr2`): textura base a dos escalas giradas (sin repetición cada 9 m), roca triplanar en pendientes, hierba donde el color del vértice es verde, grava y tierra cuarteada a manchas en lo seco, y manchas grandes de luz y de tierra rojiza; texturas nuevas `PTEX.rock/grass/gravel/cracks`. (2) `GD`/`gdTick()`: piedras sueltas y matas de hierba en 3D alrededor del jugador (radio 56 m, 42 en táctil; celdas de 3,5 m deterministas, se recolocan al moverse 6 m): piedras en pendientes y pedregales, matas verdes (Italia, destinos `green`), secas (Ática), escasas en desiertos; nunca dentro de murallas/Urbs, caminos, edificios ni agua.
- v171 · Antorcha en los muros: `MeshLambertMaterial` (r128) calcula las luces en los vértices; en muros largos (murallas de Saepinum) los vértices quedan fuera del alcance de la antorcha y el muro salía oscuro o a triángulos. Ahora las luces puntuales se calculan por píxel: se quita el bucle de `NUM_POINT_LIGHTS` de `ShaderChunk.lights_lambert_vertex` y se añade en `ShaderLib.lambert` (varyings `vPlPos`/`vPlNor`). El sol y el cielo siguen por vértice.
- v172 · Montes del fondo sin cortes: (1) la malla lejana conserva la altura real junto al borde de la cercana (antes se rebajaba y se veía la montaña «partida»); (2) malla lejana más fina (Atenas 12000/300, Roma 14000/350: ~40 m en vez de ~116 m); (3) `sqMount` sube de forma suave hasta una sierra de ~260 m (`260·(1−e^(−0,75·d/260))`) en lugar de cortar a pico a 700 m del borde, y baja muy lejos (>3000 m); (4) el paso de cada salida se abre en valle al alejarse del borde (ancho 9+0,4·d, rampa 31+0,9·d) en vez de un cañón de 80 m.
- v173 · Las matas de hierba puntiagudas (`GD.tf`) chocaban con el estilo del juego: ahora son matorral bajo y redondeado (icosaedro facetado aplastado, textura de hoja, verdes apagados), como tomillo, salvia o lentisco; menos densas (0,45 verde / 0,32 seco / 0,08 desierto).
- v174 · Herreros (herrería de la Subura y fundición junto al Hefestion): llevan martillo (`G_hammer_hand`), animación `forja` (bajada rápida hasta la cara del yunque, subida lenta; la izquierda sujeta la pieza), yunque con tocón, cara y bigornia (`anvilAt`), y en cada golpe chispas (`forjaChispas`/`forjaTick`, un único `THREE.Points` de 90 partículas con gravedad) y sonido metálico. El zapatero sigue con la animación `martillo` antigua.
- v175 · Veinte destinos más en el modo Atenas (regiones que faltaban): Dóride, Anfisa (Lócride Ozolia), Opunte (Lócride Opuntia), Sición; Ítaca, Cefalenia, Léucade, Zacinto; Tasos, Lemnos, Samotracia; Cos; Cime (Eólide), Cnido (Dóride de Asia); Siracusa (`siracusa386`, para no chocar con la de Roma), Tarento; Cirene; Olbia, Panticapeo, Sinope. Datos en `D386B` (antes de «EL INTERIOR DE CRETA»): entradas al final de `ISLANDS` (al final, para no mover las coordenadas de las partidas guardadas), `MED_POS`, caminos en `WORLD_LINKS` (Dóride–Eta/Parnaso/Anfisa, Anfisa–Delfos, Opunte–Termópilas, Sición–Corinto/Egio), `SIMPLE_GR` (dos estelas, templo, casas, puerto si es costa, vida) y un personaje con lección y prueba por destino (históricos: Pólibo, Ctesias, Arquitas). En el mar del minijuego, Ítaca, Cefalenia, Lemnos, Samotracia y Sinope pasan a ser puertos.
- v176 · Personas en el suelo: módulo SUELO (`PEOPLE` registra cada `makePerson`; `sueloTick` en `scene.onBeforeRender`): cada imagen coloca a las personas cercanas (parent=scene, no `noSnap`) sobre el suelo visible: plataforma si están encima de una, si no la malla del terreno (`meshH`), que junto a los edificios puede diferir hasta ~1 m del suelo físico (caso: neócoro del Hefestion flotando 1,1 m). Nadie queda por debajo del suelo visible; por encima solo se baja a quien está en el suelo físico (las estatuas sobre pedestales no se tocan; las de bronce llevan `noSnap`). Caminos: el muro curvo de la Pnyx se abre donde lo cruza el camino al Pireo; `courtyardHouse` y la cuadrícula del Pireo no levantan casas sobre un camino; los puestos de `oficio` se apartan del camino (el del pescado estaba en la Vía Panatenaica). Herramienta `herramientas/qa_visual/caminos.js`. (Revisado en v177: el tramo del Pireo es el camino que entra en el agua.)
- v177 · Misión «El tábano» (módulo SOC, modo Atenas): Jantipa junto a la cárcel (`soc:jantipa`) → ofrecer un gallo a Asclepio en un altar junto al Asklepieion (`soc:altar`, 2 óbolos; Fedón 118a) → de noche (21-4,5 h) cerca de la cárcel aparece la sombra de Sócrates, que te sigue revoloteando, te suelta pullas cada 20-40 s y te levanta si te sientas. Duelo (`socDuel`, una vez por día): tres rondas (valor, Laques; piedad, Eutifrón; paradoja de Menón). Las definiciones se refutan; se gana (≥2 puntos) reconociendo la ignorancia, devolviéndole la pregunta de Eutifrón 10a y comprometiéndose a examinar (Apología 38a). Premio: lección `socrates_tabano`, +3 Sophía, +2 Lógos, +1 Kléos, 3 óbolos. Revisado lo pendiente: el tramo del camino del Pireo (-1169,699) no es un error, es el final del camino que entra en el agua del puerto.
- v178 · Misión «El perro» (módulo DIO, modo Roma), gemela de «El tábano»: Primigenio, acomodador del teatro de Pompeyo (`dio:acomodador`; cuenta el cínico Diógenes azotado en el 75 por insultar a Tito, Dión Casio LXVI 15) → beber con las manos en la fuente pública (`dio:fuente`, Diógenes Laercio VI 37) → de noche (21-4,5 h, como Sócrates, a petición) en el Foro aparece la sombra de Diógenes con su lámpara: te sigue, ladra (`sfxBark`) y suelta pullas (se burla del dinero si llevas más de 40 sestercios). Duelo (`dioDuel`, una vez por día): riquezas (autarquía), qué es un hombre (cosmopolitismo, el gallo desplumado) y «pídeme lo que quieras» (se gana con «Apártate, que me tapas el sol»). Premio: lección `diogenes_perro`, +2 Sophía, +2 Lógos, +1 Areté, +1 Kléos, 3 sestercios. Las lecciones y fuentes de Sócrates y Diógenes se registran en `socSetup`/`dioSetup`, porque en Roma `LESSONS` se rehace al arrancar.
- v179 · Destino nuevo Crotona (en `D386B` y al final de `ISLANDS`; personaje Glaucias, entrenador; estelas de los atletas y de Hera Lacinia) y misión «El silencio» (módulo PIT, modo Atenas), gemela de las de Sócrates y Diógenes: Éurito, viejo pitagórico histórico (`pit:eurito`) → de noche, juramento de la tetractys en las ruinas de la casa de Milón (`pit:ruinas`, elegir el triángulo 1-2-3-4) → la sombra de Pitágoras (lino blanco, corona de oro, calzones, Eliano XII 32) te sigue por Crotona de noche y te riñe con los akúsmata, y además si corres, comes o te sientas. Duelo de cuatro rondas (`pitDuel`, una por día, se gana con ≥3): lo más sabio (el número), la octava 2:1, el perrito apaleado (metempsícosis) y, al final, guardar silencio (echemythía). Premio: lección `pitagoras_crotona`, +3 Sophía, +1 Eusébeia, +1 Kléos, 3 óbolos.
- v180 · Misión «El oscuro» (módulo HER, objeto `HRC` porque `HER` ya existía; modo Atenas, Éfeso): Melita, una «abeja» de Ártemis (`her:melita`) → de noche, jugar a las tabas en el patio del Artemision (`her:tabas`; la tirada de Afrodita o tres tiradas; fr. 52) → la sombra de Heráclito, oscura y con brasas que se encienden y apagan, te sigue por Éfeso y suelta fragmentos (y otros según lo que hagas: sentarte, antorcha, agua, correr). Al hablarle te lleva al río Caístro (nuevo, por el valle llano del sur, z≈+360, `HRC.rio`); dentro del agua te explica el cambio en cinco frases (fr. 12, 126, 49a, 91, 84a; con tiempo real, no dt) y allí empieza el duelo de cuatro rondas (≥3): el río, la guerra y la paz (fr. 51/53), el camino arriba y abajo (fr. 60), «me he buscado a mí mismo» (fr. 101). Premio: lección `heraclito_efeso`, +3 Sophía, +1 Lógos, +1 Kléos, 3 óbolos.
- v181 · Antorcha: se enciende al seleccionarla en la barra y se apaga al cambiar de objeto; la F salta a ella y vuelve al objeto anterior; al empezar, el cursor no está en la antorcha. NPC que atravesaban edificios: `npcStep()` (paso libre con `isFree`, rodeo de ±0,5/1/1,5 rad; si ya estaba dentro, le deja salir) en paseantes, ladrón de los sucesos; los destinos del Ágora se eligen libres; los personajes con horario no cruzan edificios (si están lejos del jugador, se colocan en el destino). Herramienta `herramientas/qa_visual/atraviesan.js` (Ágora y Foro: 0 casos tras el cambio).
- v182 · Gradas que se pisan: `CAVEAS` (registro) y `caveaH()` entran en `floorAt`. Teatros (`theatre()`, tipo 't': rampa suave del borde de la orquesta, pendiente continua por los peldaños y pasillo de arriba), anfiteatros de destino (`amphi()`, tipo 'a': las puertas de los ejes siguen a ras de suelo y junto a ellas las gradas suben en rampa) y Coliseo (tipo 'c': elipse por bisección sobre el podio de 7,8 m, sin los túneles de los ejes; ya no se encierra al jugador en una caja de 2,8 m al salir del vomitorio). En `tryMove`, desde lo alto de unas gradas no se salta al vacío (>2,5 m). Probado: Marcelo 1,2→18,4 m; Capua, de la puerta a la arena y 11,5 m de cavea; Coliseo, 21,7→41,9 m y a lo largo de la fila, y abajo frena en el podio.
- v183 · Bajo las gradas no se ve nada (fiel a la arquitectura: las cáveas griegas se apoyaban en la ladera y se cerraban por los lados con muros de contención, *analémmata*; las romanas, sobre bóvedas, con el muro de los *tribunalia* sobre los *aditus*). `theatre()`: muro de piedra en cada extremo de la cávea que sigue el perfil de los peldaños hasta el muro exterior, con colisión. `amphi()`: muros a ambos lados de cada puerta de los ejes (antes se veía la sección hueca) y dintel en la fachada sobre la puerta; se quita la rampa falsa junto a las puertas (el jugador andaba por dentro de la malla); a las gradas se sube por una escalera exterior de dos tramos adosada a la fachada, como la del anfiteatro de Pompeya, con rellano y peldaños hasta lo alto de la cávea; desde la arena no se sube (podio). Probado en Capua: del pie de la escalera (1,3 m) al rellano (16,1 m) y bajada por la cávea, 0 fallos. `__d.CAV2()` expone las cáveas.
- v184 · Avisos que se abren: `toastTarget()` reconoce por la etiqueta los avisos con sitio propio (Curiosidad → Diario/Curiosidades; Lección aprendida → Lecciones; Mito reconocido → Mitos; Primeros pasos, Misión y Encargo → Primeros pasos; Copias la inscripción → Lugares; Llega el… → Fiestas; ★ Logro → Códice, sección Logros). Esos avisos llevan la pista «[Y] Abrir en el Diario» (en móvil, «Toca para abrirlo»); con Y o tocándolos se abre la pestaña y se resalta la entrada (`.jHit`). El tutorial se salta con la tecla Retroceso (sin soltar el ratón). Diálogo en móvil: tras aprobar un «Ponme a prueba», el resumen largo dejaba los botones a 0 px y no había forma de salir; ahora los botones no encogen (máx. 45vh, con desplazamiento), el texto se desplaza y hay un botón ✕ fijo en la cabecera (`#dX`, como Esc).
- v185 · Curia Julia visitable (en `romaForum`): muros huecos de 1 m con colisión y la puerta abierta (hojas de bronce giradas hacia dentro), suelo de mármol a 1,6 m (el de la escalinata), tres gradas bajas con bancos (*subsellia*) a cada lado, tribunal con dos sillas curules al fondo, la Victoria de oro sobre el globo con su corona (la de Tarento, puesta por Octavio al inaugurar la Curia el 28-VIII-29 a.C., tras Accio: Dion Casio 51,22), su altar con fuego e incienso (Suetonio, *Aug.* 35,3: incienso y vino antes de cada sesión) y el escudo de oro (*clupeus virtutis*, *Res Gestae* 34). Objetos `cur:altar` (tres textos: la Victoria y su altar, con la retirada del 382 y el debate Símaco-Ambrosio marcados como futuro; el escudo; cómo se vota, *pedibus in sententiam ire*) y `cur:sala` (aviso: el edificio conservado es la reconstrucción de Diocleciano, tras el 283). Se registran envolviendo `colSetup`. La luz: se reutiliza `ROMA.bodaLight` (sin luces nuevas en la escena) sobre el altar mientras el jugador está dentro (`curTick`).
- v186 · Menú de Esc reorganizado (la izquierda, cualidades y resumen, no cambia). Derecha (`gmRight`): «Volver al juego»; CONSULTAR, seis botones grandes con su tecla (Diario J, Plano M, Biblioteca B, Códice C, Zurrón I y **Ayuda**, destacada); EN EL CAMINO, ocho acciones pequeñas (pasar horas, antorcha, caballo, vista, foto, comercio, vestuario, música); y dos botones anchos que abren su página: **Ajustes** (sonido, cámara, palabras griegas/latinas, iluminación, sombras, tiempo, accesibilidad, controles, pantalla completa) y **Partida** (guardar, cargar, cambiar de época, panel del profesor). La página de Ayuda reúne la pista del pedagogo (G), el nivel de ayuda, los controles y la accesibilidad. `GM.page` guarda la página; Esc en una página vuelve al menú, no lo cierra. Iconos nuevos: help, cog, hint, disk.
- v187 · Vida en el campo y los caminos (`NAT2`, `n2Tick` en la cadena): todo alrededor del jugador y fuera de murallas/Urbs, desactivado en modo ligero de accesibilidad. (1) El matorral bajo de GD y las flores se mecen con las rachas (`n2Sway`, en el sombreador, con el mismo `WIND`). (2) Flores silvestres de temporada en dos InstancedMesh (tallo y flor), más densas en los bordes de los caminos (2,6–7 m del eje) que en el campo: primavera amapolas, manzanillas, anémonas y crisantemos; verano amarillas y cardos; otoño azafrán silvestre; invierno narcisos. Caché por celda (`N2C`): recolocar al andar cuesta ~5 ms cada 7 m. (3) Mariposas de día (no en invierno ni con lluvia), alas instanciadas que baten, de flor en flor; huyen si te acercas. (4) Lagartijas al sol sobre las piedras de GD (primavera y verano, de 9 a 17,5 h, sin nubes); corren y se esconden a 4 m. (5) Saltamontes que saltan delante al andar por el campo (no en los caminos ni a caballo). (6) Hojas secas que cruzan con las rachas en otoño. Coste por fotograma < 0,5 ms; llamadas de dibujo nuevas: 5 instanciadas + 3 lagartijas + 4 saltamontes.
- v188 · Mariposas más visibles: alas de 24 × 19 cm (antes 11 × 8,5), estrechas por detrás, y material sin sombreado (`MeshBasicMaterial`) para que sus colores se vean desde cualquier ángulo.
- v190 · Fauna salvaje (`WFA`, `wildTick`): aparecen alrededor del jugador (máx. 6, 4 en móvil), según el bosque (`WILD_FA` por destino: osos y lobos en la Sila, el Pindo, los Alpes Julios; jabalíes y ciervos en el Erimanto, la Ciminia, las Ardenas…), la hora (lobos y zorros de noche; ciervos al alba y al atardecer) y fuera de los bosques liebres y zorros. Usan los modelos de piezas del bestiario `WILD` (`animal()`), al que se añaden zorro, corzo y gamo con sus datos en `FAUNA_INFO`. Pastan, pasean y huyen al acercarte (la liebre en zigzag); con un diálogo abierto se quedan quietos. Al ver por primera vez una especie, aviso con su dato y fuente, y queda vista (`state.fauna`, como al hablar con ella). Cantos en el bosque, sintetizados: cuco en primavera, tamborileo del pito, ruiseñor al anochecer. Bosques nuevos sin tocar el azar global (`forestBuild(I,n,true)`, `groveIn`): robledal de Dodona (Homero, Heródoto 2,55) y el Altis de Olimpia (acebuches, plátanos y álamos blancos; el acebuche Kallistéphanos; Pausanias 5,14-15). Arranque: `forFP` filtra las huellas cercanas antes de muestrear (antes se comparaba cada árbol con todas). Aviso: los errores de `rc:mirador` en la QA de Atenas ya existían antes.
- v191 · Bosques célebres, todos con su propio azar (`forRng`, `groveIn` con zona excluida): **Colono Hípico** junto a la Academia (laureles y olivos, ruiseñores al anochecer; el bosque de las Euménides del *Edipo en Colono*; se construye envolviendo `buildGeoGR`); **el Averno** en Cumas (encinar oscuro alrededor del lago y la **rama de oro** como objeto `av:rama`, *Eneida* 6; Estrabón 5,4,5: Agripa taló aquel bosque); **el bosque sagrado de Massilia** (lo que queda tras la tala de César: tocones, arboleda nueva e ídolos de tronco; Lucano, *Farsalia* 3, 399-452, con aviso de que es poesía); **Dafne** en Antioquía (laureles, cipreses, plátanos y fuentes; Estrabón 16,2,6); y un destino nuevo, **el bosque de Teutoburgo** (`teutoburgum`, desde Colonia Agripina): robledal y hayedo que cubren un 35 % del mapa (`FORESTS.*.N` y `cover`, también subidos en la Sila y la Ciminia), el muro de tierra de Kalkriese, pantanos, el túmulo de Germánico y cráneos en los troncos; estelas sobre Varo, Germánico, Kalkriese y los bosques sagrados germanos, con lo posterior al 80 marcado; la sombra de un legionario de la XIX (`NAT_NY`); uros (`WILD.urus`, César 6,28). Para no mover lo construido después, `destTrees` se salta Teutoburgo (sus árboles los pone `forestBuild`).
- v192 · Mirar con atención con el **clic derecho** (mantener; Q sigue valiendo); clic izquierdo o E: la ficha. El clic derecho ya no usa el objeto de la barra (queda R; textos y panel de controles actualizados). Bajo la mira sale ya una primera definición (`c.def`, `atShort`). Más cosas que mirar (`atCands` ampliado, `atPick` con alcance `far` y prioridad `bias` por tipo): edificios con nombre (definición de su estela o del glosario `GLOSS`, `bldDef`), casas (oikía / ínsula o domus), árboles por especie (se registran al plantarlos en la rejilla `TRG` vía `treesGLB`, `forestBuild` y `groveIn`, sin tocar el azar; `TREE_DEF` con 15 especies y su sentido en Grecia y en Roma), flores silvestres (`FLOWER_DEF` por color: amapola y Tarquinio, anémona y Adonis, narciso y Perséfone…), animales salvajes (`WFA`), mariposas (psyché) y lagartijas (Apolo Sauróctono, solo en Roma). Nota de pruebas: en el Chromium sin pantalla, al bloquearse el puntero la cámara salta; en las pruebas se desactiva `requestPointerLock`.
- v193 · Mirar con atención (3): todo lo interesante. (1) Registro `ATR` (rejilla de 40 m): se envuelven ~35 constructores (`statue`, `herm`, `natAltar`, `natAshAltar`, `natSpring`, `natTomb`, `natMile`, `natInn`, `natKiln`, `natHives`, `natCairn`, `natPyre`, `natTower`, `natReeds`, `natBlocks`, `caveMouth`, `lionStatue`, `crane`, `menorah`, `quadriga`, `makeShip`, `pool`, `palm`, `pebbleMosaic`, los egipcios, `r3Lighthouse`, `r3Camp`, `tumulus`, `aqueductBridge`, `arcadeLine`, `bridge`, `stoneBridge`, `vineyard`, `addTorch`, `addRiver` con nombre) que solo anotan posición, sin tocar el azar; `ATX_DEF` da nombre, subtítulo y texto para Atenas y Roma (con fuentes: Tucídides 6,27 de las hermas; Horacio Sát. 1,5; Vitruvio 10,2; Josefo 7,148; Heródoto 2,124 y 3,28; Polibio 6; Frontino 16, marcado como posterior…). (2) `atGround`: si no apuntas a nada, un rayo hasta el suelo (≤110 m) dice qué hay: el mar, agua de río, un camino (con su nombre de `ROADS`), campo de cereal, viña, olivar, monte bajo (la frigana), roca caliza o prado; mirando arriba, el Sol (Anaxágoras) o la Luna (noumenía / calendas). Registrados en Atenas: 363 puntos de río, 249 antorchas, 151 hermas, 51 barcos, 45 estatuas…
- v194 · Mirar con atención (4): columnas con su orden (`addColumn` → dórica, jónica, corintia, toscana; Vitruvio 4,1 y 4,7; la corintia de Basas en Atenas), frontones de los templos (`temple`, por delante y por detrás, con el nombre del templo), pórticos, puestos de libros (Platón, *Apología* 26d; Marcial, marcado como posterior), murallas (`ringWall`), muros de recinto, puertas con nombre (`portaServ`), ruinas, terrazas, volcanes (Píndaro; la erupción del 79 y Plinio), torres, templos egipcios, la pirámide escalonada, flamencos, palomas, álamos (las Helíades), figuras de bronce y leones; y los talleres y puestos (`OFIC`, con su propio texto). En Roma se registran ~5000 cosas (1580 columnas corintias, 1511 toscanas, 460 estatuas de mármol…). Rendimiento: la definición corta se calcula solo para lo apuntado; alturas cacheadas (`f._gy`, árboles); lo que queda detrás de la cámara se descarta.
- v195 · Game feel 4 y gestos. Control: margen de 0,12 s para saltar tras dejar el suelo (coyote) y salto recordado 0,15 s antes de aterrizar (`player.lastG`, `player.jbuf`); el roce con paredes, la subida suave en escalones y el FOV al correr ya existían. Interacción: anillo dorado que late bajo lo que E activaría (`GF4.ring`) y un tic al cambiar de objetivo; pergamino al leer estelas y relieves, campanilla en las esferas. Eco: convolución con eco sintético (2,2 s) que sube en la Curia, la caverna, el laberinto, el Hades, la Gran Pirámide, el Coliseo y un poco en las gradas (`gf4EchoAmt`). Gestos (`gsTick`): cuello creado a 1,55 m con las piezas de la cabeza (`gsRig`); quien te habla gesticula al ritmo del texto según la frase (palmas al preguntar, brazo alzado al exclamar, mano al pecho, señalar, encogerse, compás) y te mira; estilo: himation en Atenas = gestos contenidos, toga en Roma = la izquierda sujeta el manto y adlocutio al exclamar; los demás te siguen con la mirada, tienen gestos en reposo (rascarse la cabeza, brazos a la espalda, mano al pecho, mirar alrededor) y se sorprenden si vuelas; corrillos de paseantes parados que conversan por turnos. Temas nuevos: Quintiliano, «¿Cómo se mueven las manos al hablar?» (Inst. 11,3); Isócrates, el brazo dentro del manto (Esquines, Contra Timarco 25, marcado como posterior; Cleón, Const. de los atenienses 28). Si el personaje anda, solo se mueve la cabeza.
- v196 · Game feel 5. Ceremonia (`gfSeal`, `gfFanfare`): sello dorado con corona de laurel (SVG) y fanfarria de lira con golpe grave al completar un capítulo (envolviendo `storyNext`), cumplir un encargo, terminar los primeros pasos o conseguir un logro (por la etiqueta del aviso); arpegio breve al aprender una lección; sonido de páginas al abrir el diario y al cambiar de pestaña. Sonido situado (`gfAt`): los ruidos de los talleres (`sfxOficio`) suenan desde el taller más cercano de ese tipo, a izquierda o derecha y más flojos de lejos. Agua (`gf5Tick`): chapuzón con sonido al meterse en agua de más de 0,3 m y ondas alrededor mientras se está dentro (las salpicaduras al pisar ya existían). No hecho: revisión de tirones (el navegador de pruebas es demasiado lento para medirlos).
- v197 · Codos y objetos que reaccionan. `gsElbow`: la primera vez que un personaje gesticula (`gsRig`), cada brazo se parte a media altura: los triángulos por debajo del codo pasan a un grupo-antebrazo con pivote en el codo (se copian todos los atributos de la geometría, incluido el color de vértice del AO; sin él salían negros) y una esfera tapa la junta. `GSET` ahora con 8 valores (codo izq./der.): mano al pecho, palmas arriba, compás con el antebrazo, mano a la cabeza, adlocutio, y gestos nuevos `barbilla` (pensar; quien escucha a veces lo hace) y `juntas`; con toga, la izquierda sostiene el pliegue doblando el codo. No se tocan los personajes con pose fija (`userData.pose`). Vasijas y cestos (`PGEO.jar`, `PGEO.basket`; 1072 en Atenas) se tambalean con un «toc» de barro al rozarlos a pie o a caballo (`wobTick`, rejilla de 10 m, se reescanea al cambiar de destino). Las puertas no se abren: son pintadas y no hay interior detrás.
- v198: tirones y caras. Perfilador de ticks (`?prof` o `#debug`; `__d.profReport()`, `__d.profReset()`). `cullRegister` reanudable (250 por cuadro, cursor `CULL.ci`, pausa `CULL.rest`): de 3,8 ms a 0,6 ms por cuadro. `faunaTick` con LOD (lejos de 90 m, 1 de cada 3 cuadros). Niebla del mapa: `state.fog[región]`, rejilla de 40 m, se revela en 120 m (`fogTick`, `mapFog`). Caras: boca que se abre al hablar (`gsMouth`, solo el interlocutor) y parpadeo cada 2-7 s (`gsEyes` sobre `P_eyes`; `faceTick`, 16 m). Cejas: no hechas.
- v199: personajes atentos (bloque «PERSONAJES ATENTOS», `GZ`). Mirada con turnos (`gzLook`: mira 2-4,5 s, aparta 2,5-7,5 s, hasta 9 m; ahora también paseantes que no están en corrillo). Saludo con la cabeza a quien ya conoces (`state.seen['m:'+id]`, cada 90 s). Cejas móviles (`gzBrows`: se separan de la pieza fija de la cara solo en quien reacciona; la geometría sin cejas se cachea en `GZ.bare`) con expresiones `GZ_EX` (sorpresa, enfado, tristeza, duda, alegría) según el tono de la frase (`gzTone`) y boca más ancha o estrecha. Empujones: el paseante se aparta de tu trayectoria y protesta (Juvenal 3, 243-246). Trueno (`wxBolt` → `gzBolt`): miran al cielo y, una vez cada 150 s, aviso del chasquido de lengua ante el relámpago (Aristófanes, *Avispas* 626; Plinio, *HN* 28, 25).
- v200: cuerpos variados (bloque «CUERPOS VARIADOS», `BV`, `bvTick` en lotes de 90 paseantes cada 0,25 s). Solo paseantes anónimos (`bvWalker`, con `Math.random`, sin tocar `R()`): niños (escala 0,6-0,76; nunca con barba, canas, carga o armas; algunos corren), ancianos (≈10 %: canas con `bvGrey`, espalda curvada `u.stoop`, paso corto, bastón en la mano con `bvStick`, marcado `userData.keep` para que `gsElbow` no lo parta), gruesos y flacos. Andares: prisa, cansado, cojea (`u.limp`), con carga; `w.sf` = cadencia del paso (cambio en el bucle de paseantes). Posturas en reposo (`u.post`): peso en una pierna, brazos cruzados (`GSET.cruzados` + antebrazos girados hacia dentro), manos a la espalda, apoyado en la pared (`bvWall`). `rotation.order='YXZ'` en estos cuerpos para que la inclinación sea local. Personajes con nombre: solo postura y, si su título dice anciano/viejo, la espalda curvada. Demografía: Frier 1982; Scheidel 2001. Depuración: `__d.BVW()`, `__d.bvAll()`.
- v201: rigor visual (bloque «RIGOR VISUAL», `ST`; se aplica desde `bvWalker`/`bvNpc` con `stWalker`/`stNpc`). Atenas: barba al 80 % de los hombres adultos anónimos (Ateneo 13, 565a); sakkos de tela en el 45 % de las mujeres. Roma: se quita la barba al 90 % (Historia Augusta, Adriano 26) y se recortan las patillas del pelo masculino, que de frente parecían barba (`stTrim`, geometría cacheada); tupé de rizos flavio en el 45 % de las mujeres sin palla (`stCurlGeo`); bulla de oro en los niños (`stFront` calcula el pecho a partir de las piezas GLB); calcei negros en senadores, cónsules, pretores, censores y emperador con nombre. Objetos de oficio en la mano según el título (`stItem`: rollo, tablillas, estrígil, cayado; `stHand`), marcados `keep` y pasados al antebrazo en `gsElbow`; 6 % de paseantes con tablillas y 3 % con rollo. Avisos «Fíjate · …» la primera vez que ves cada cosa a menos de 4,5 m (`stTick`, `state.seen['st:'+clave]`, textos en `ST_TXT`). Depuración: `__d.stFeats()`, `__d.bvAllN()`.
- v202: personas, no carteles (bloque «PERSONAS, NO CARTELES»). Memoria y fama: `state.memLog` se deduce de lo que ya guarda la partida (`memTick`: lecciones, favores de dioses, capítulos, caballo, ciudadanía o decreto, casa, y `state.bumps` de los empujones); `memFama()`. En el diálogo (`pjGreet` envuelto por `memGreet`): saludo cálido si la fama es alta, frío y ceño si es negativa, y comentarios del tipo «¿Tú eres la que respondió tan bien a…?» (no repite lo ya dicho: `state.seen['mm:'+id]`); por la calle, alguien te reconoce (cada ≥120 s). Familias y acompañantes (`famForm`, `famTick`, hasta 14 + 8): el niño va junto a su madre o su pedagogo; el esclavo, detrás del amo (`w.fol`, `w.foff`; los seguidores tienen `wait=1e9` y los mueve `famTick`; excluidos de los corrillos). Pleitos entre vecinos en un corrillo cercano cada 2,5-4,5 min (`FAM_ARG`; Nubes 207-208; Doce Tablas). Necesidades (`needTick`): almuerzo a mediodía con pan en la mano y gesto `GSET.comer`; mujeres con hidria van a la fuente más cercana por la mañana y al atardecer (`needFountains` usa `ZS_A`/`ZS_R`.agua); en verano, de 12 a 16,5 h, todos andan un 28 % más despacio y se abanican (`GSET.abanico`). Avisos «Fíjate» nuevos: fama, pedagogo, acólito/pedisecuo, pleito, fuente (Frontino, Aq. 78), almuerzo/prandium, calor (Marcial 4, 8). Sin hacer: sentarse a la sombra.
- v203: oficios del campo (bloque «OFICIOS DEL CAMPO», `RU`). Al entrar por primera vez en un mapa de naturaleza (`RD_MAPS`), `ruBuild` monta las escenas de `RU_MAP[id]` con `forRng` (no toca `R()`): leñador (golpes de hacha con sonido), resinero, cazador con dos perros y redes (da vueltas), pajarero con caña de liga, cortador de raíces, colmenero (colmenas de barro tumbadas en Grecia, de mimbre en Italia; humo, abejas y zumbido), pastor con rebaño de ovejas y cabras, perro y siringa (en el Clitumno, bueyes blancos; en el Soracte, los Hirpi Sorani), altar de campo a Pan y las ninfas (Grecia) o augur con lituus (Italia), canteros en ladera empinada (`ruSteep`; Pentélico y Luna), lavanderas en la orilla (`ruBank`), barquero que cruza el río y te pasa por 1 óbolo o as (`ruFord`, `ruFerry`), pescador de púrpura (Ténaro) y buceador de esponjas (Escirónides) en la costa (`ruShore`), mendigo junto al camino (Parnaso, Nemea, Nemi/Aricia, Clitumno; limosna = +1 Eusébeia/Pietas al día) y un caminante por mapa (hemeródromo, buhonero o veterano; aviso «Fíjate» al cruzarlo). La granja (`ruFarm`) tiene era, olivo, viña, lagar y campo, y cambia de faena con el mes (`ruFase`: aceituna, poda, cava, siega, trilla con bueyes, vendimia), con textos de Hesíodo o de Varrón y Catón. Cada escena tiene diálogo con fuente (`RU_TX`, `ruAct`, acciones `ru:`; +1 Sophía/Sapientia la primera vez de cada oficio) y ficha en el modo atención (`ATX_DEF.ru_*`). `ruGround` asienta cada pieza en el suelo. Ya existían y no se tocan: carboneros, pescadores, rebaños y tráfico de `RD`. Sin minas (no hay mapa del Laurión; Las Médulas ya existe).
- v204: modo atención sobre las personas (bloque «MODO ATENCIÓN: QUÉ ESTÁ HACIENDO CADA PERSONA», envuelve `atCands`). Cada persona de los oficios del campo (`ATP`), de la granja según la faena y el puesto (`ATP_FARM`), los caminantes de `RU.mov`, el tráfico de `RD.mov` (`ATP_RD`: carretero, arriero, correo, porteador, legionario, peregrino, pastor) y los campesinos de `RD.fields` (`ATP_FIELD`) es un candidato propio, también si se mueve (posición de mundo cada vez). En la ciudad, el transeúnte dice qué hace: con su pedagogo o su madre, esclavo acompañando al amo, amo seguido de su esclavo, discutiendo, almorzando, yendo a la fuente, abanicándose, charlando; niños y ancianos con su ficha. Arreglo: un niño ya no puede ser «amo» con esclavo (`famForm`).
- v205: partida de prueba simulada (`scratchpad/tools/t_play.js`: inicio, personaje, menús, diálogo, quiz, atención, campo, noche; sin errores de consola en Atenas ni en Roma). Arreglos: glosario sin mirar dentro de `select/option/button` (salían Tebas, Corinto… en «Tu personaje»); partida nueva mirando al objetivo del primer paso (`startGame`); cartel de nombre de los NPC oculto a menos de 3,2 m; aviso «E · Hablar con…» oculto en el modo atención (`body.atOn`) y fondo oscuro tras el nombre; con lluvia se enciende un farol de cuerno (`TORCH.lantern`, luz al 62 %; Marcial 14, 61) en vez de quedarse a oscuras; radio de la granja 8 m. Pendiente: vista de llegada a los mapas de naturaleza (a veces mira a una ladera); el recuadro del tutorial tapa la parte de arriba mucho rato.
- v206: tres mejoras de la partida de prueba. Llegada (`ARV`, `arvTick`, `arvBlock`): tras un salto de más de 60 m, si la vista da contra una ladera (`arvBlock`≥3), a los 0,5 s gira hacia la dirección menos tapada y más cercana al centro del mapa (en el Citerón, de 19,5 a 10). Tutorial: a los 7 s en el mismo paso el recuadro se encoge y se vuelve translúcido (`#tut.mini`; vuelve con el ratón encima). Cuestionario: la pista de la tablilla explica que es la ayuda de llevar apuntes hasta Sophía/Sapientia 4.
- v207: «Tu viaje, poco a poco» (bloque del mismo nombre). Herramientas por etapas (`CAP_FEAT`, `capLvl`, `capOk`; nunca se cierran: `state.capMax`): 1 inicio (diario, plano, ayuda, ajustes, vista, antorcha); 2 con 3 primeros pasos, 1 lección o 1 capítulo (modo atención, biblioteca, zurrón, pasar horas); 3 con 3 lecciones, los 10 pasos o 3 capítulos (códice, comercio, vestuario, caballo —o si ya tienes su encargo—, modo foto); 4 con 6 lecciones, 4 días o 5 capítulos (música antigua). Cerrojos en `openLibrary`, `advanceTime`, `callHorse`, `objZurron`, `eduCodex`, `eduMusic`, `eduTrade`, `vestMenu`, `phToggle`, `atShow` (aviso «Aún no»); botones de la barra ocultos; en el menú, candado y condición (`gmRight` envuelto). Al subir de etapa, ventana «Se abre más camino» (`capTick`; partidas ya empezadas: sin ventana). Ajustes: «Mostrarlo todo desde el principio» (`state.unlockAll`). Meta del modo libre: «Tu viaje» en el objetivo (tras los primeros pasos: vivir en la ciudad 12 lecciones → el regreso con el paisano → las grandes pruebas) y en el menú (`viaje`, `viajeHTML`).
- v208: mantenimiento. (1) El `<script>` de 25.500 líneas se ha partido en 136 módulos (`fuente/codigo/`, cortando por las marcas `// ====`; el último, `900_creta_y_arranque.js`, arranca el juego y define `__d`: los módulos nuevos van antes, con números 136-899). `construir.py` los une en `@@CODIGO@@` y regenera `fuente/codigo/INDICE.md`; comprobado que el resultado era idéntico byte a byte antes de los arreglos. `herramientas/dividir_codigo.py` es el divisor (uso único). (2) Pruebas: `herramientas/pruebas/comprobar.js` (sin navegador, 4 s: construye, sintaxis, funciones repetidas, funciones del bucle `gfTick`, marcadores, tamaño) y `todo.sh --navegador` (huella del mundo y prueba de humo en Atenas y Roma; `huella.js` compara edificios de la ciudad, estelas y llegadas con `huella_atenas.json`/`huella_roma.json`; `ACTUALIZAR=1` para guardar una nueva). Guía en `fuente/LEEME.md`. (3) Fallos encontrados por las pruebas: `wseg` estaba declarada dos veces con firmas distintas y la romana pisaba a la de Atenas, así que los muros de colisión de varios edificios de Atenas se creaban con NaN (se atravesaban): la romana es ahora `wsegO`. `greekTheatre(x,z,…)` duplicada y sin uso, eliminada. Y el mundo de Atenas no era el mismo en cada carga: `courtyardHouse` recolocaba casas con `Math.random()` y eso desordenaba `R()` (702 casas cambiaban de sitio); ahora usa `forRng` con semilla en la posición. Atenas y Roma son ya deterministas (comprobado con dos cargas).
- v208b: el aviso «destino sin llegada: troya» de la prueba de humo no era un fallo: los cuatro destinos marítimos antiguos (Delos, Creta, Lesbos, Troya) no tienen `arrive`/`town`, llegan por su puerto (`PORTS[id]`). La prueba (`humo_atenas.js`) acepta ahora el puerto y sigue comprobando que la llegada no esté bajo el agua. El puerto de Troya está en la playa, a unos 590 m de Ilión, con la colina y el túmulo de Aquiles a la vista.
- v209: el camino de Ilión (módulo `136_camino_de_ilion.js`, `ILR`, `ilionRoad`, `ilrTick`). Al entrar en Troya se traza un sendero de tierra (552 m, 2,6 m de ancho, `drapeStrip`) desde el puerto (`PORTS.troya`) hasta el hueco de las murallas en ruinas más orientado al mar y dentro, a 58 m del templo; si cruzase el Escamandro pondría un vado de piedras (hoy no lo cruza). Estela «La playa de los aqueos» (`puerto_aqueos`): Heródoto 7, 43 (Jerjes sube a Ilión en el 480) y Arriano, Anábasis 1, 11-12 (Alejandro, en el 334, marcado como futuro); avisa de que el trazado es una reconstrucción.
- v210: la llegada al Citerón pasa de `arr:[-300,40]` (un hoyo: el allanado la dejaba a 3 m entre laderas de 30-60 m, tapada en todas direcciones) a `arr:[-380,-60]`, en llano y con vista al valle (módulo 093). Huella de Atenas actualizada.
- v211: sentarse (módulo `137_sentarse_y_sombra.js`). Rodillas: las piernas se parten en muslo y espinilla con `gsElbow` (`personKnees`); `personPose(g,'sit'|'ground'|'kneel'|'stand',alturaAsiento)` baja el cuerpo (`u.poseDy`) y marca `noSnap` para que SUELO no lo suba. Con túnica larga la tela no se dobla: nunca en el suelo ni de rodillas, sino sentado sobre una piedra o un banco de 45 cm (`sitStone`, `sitLow`, `kneelOrSit`); con túnica corta, de verdad. Bancos de piedra junto al Ágora y al Foro (`sitBench`, `SIT.benches`, 6 y 5): de vez en cuando un paseante parado va a sentarse 40-100 s. En verano (con `NEED.hot`), algunos van a la sombra del árbol más cercano (`sitShade`, con `TRG` y `SUNDIR`) y se sientan 60-150 s. El modo atención dice «descansando en un banco» o «sentado a la sombra». Las lavanderas, el cortador de raíces, el pescador de púrpura y el mendigo usan estas posturas.
- v212: paisaje sonoro (módulo `138_paisaje_sonoro.js`, `psTick`). Templos de día: aulós con bordón (Grecia) o tibia (Roma; Plinio, HN 28, 11), avisos «Escucha». Noche en la ciudad: mochuelo de Atenea («lechuzas a Atenas», Aves 301) o cárabo en Roma (`sfxLechuza`; fuera de la ciudad sigue el `sfxOwl` de gfAudio), perros lejanos y, de 19,5 a 23,5 h, una lira de banquete. Mercado: monedas junto a los vendedores. Música de ambiente cada 70-150 s: lira (Grecia), tibia (Roma) o siringa (campo) en modos dorio, frigio o lidio; Ajustes → «Música de ambiente» (`state.musOff`). Gaviotas y crujidos ya los hacía gfAudio (la comprobación rápida cazó los nombres repetidos).
- v213: el Laurión (modo Atenas; módulo `139_laurion.js`, entrada al final de `ISLANDS` en el 011 y enlace `['atenas','laurion']` en `WORLD_LINKS`). Pozos con torno que gira y dos esclavos, bocas de galería, lavadero con zócalo, cisterna, mesa inclinada y balsas, escoriales, dos hornos con humo junto al mar, torre y teatro de Tórico (`greekTheatre`). Cinco textos de diálogo (`LAU_TX`, acción `lau:`, +1 Sophía la primera vez de cada uno) y cuatro estelas: la plata de Atenas (Hdt. 7, 144; Ath. Pol. 22, 7), los esclavos de las minas (Jenofonte, Ingresos 4, 14, marcado como futuro; Tucídides 7, 27), las concesiones de los poletas (listas desde el 367, marcado) y Tórico. Sin `R()` en el mapa (posiciones fijas y `forRng`), pero el camino nuevo de Atenas al Laurión cambia qué casas encajan junto a los caminos y, en cascada, 858 casas de la ciudad cambian de sitio (huella de Atenas actualizada). `comprobar.js` dice ahora el módulo y la línea de un error de sintaxis.
- v214 (6e): repaso de los grandes edificios de Roma con las medidas publicadas. Corregidos: Basílica Julia 84×42 → 101×49 m (la estela ya decía 101×49), templo de Júpiter Capitolino 46×56 → 53×62 m de podio (medida discutida; se dice en la estela), Cástor y Pólux 30×46 → 32×50, Circo Máximo: espina 380 → 344 m, metas en ±176 y arena de 92 → 86 m de ancho (Platner-Ashby). Comprobados y bien: Coliseo (188×156, arena 83×48, 4 pisos ~48 m), Curia, Rostra, Saturno, Vesta, Marte Vengador y muro del Foro de Augusto, Mausoleo (90 m), Ara Pacis, Teatros de Pompeyo y Marcelo, Templo de la Paz. Ya anotados antes: el Panteón de Agripa (forma desconocida, rotonda adrianea como aproximación) y el incendio del 80. Sin cambiar: la Concordia tiene en realidad cella transversal (45×24 m) que romanTemple no sabe hacer. Huella de Roma actualizada (solo cambian tamaños de edificios; sin solapes).
- v215 (fallos del vídeo de la usuaria, partida en el Eta y Troya): (1) relieve de los mapas de paso: los montes («blobs», 011 islandBase) tenían perfil parabólico con escalón y hasta 58° en el borde; ahora perfil (1-d²)² y H ≤ 0,55·R (≈40° máx.). (2) las rampas entre un allanamiento (pad) y el monte medían siempre 18 m: si un camino o un pueblo cortaba un monte, paredes verticales (el «cañón» del vídeo); ahora el ancho (p.bw) crece con el desnivel (18-110 m). (3) el pueblo de los mapas SIMPLE se fijaba a 4 m de altura aunque estuviera en la ladera de un monte (pozo de paredes verticales en el Eta, el Liceo, las Escironias…); ahora a la altura del terreno (mín. 4). Medido: superficie con más de 45° en el Eta 17,6 % → 3,1 %, Taigeto 25 % → 5 %, Tempe 31 % → 1,5 %. (4) flatNear(): fuentes (natSpring) y fiestas rurales buscan suelo llano; el agua de la fuente ya no queda inclinada respecto a la ladera. (5) fiesta de la trilla: los bailarines siguen el suelo (antes flotaban o se hundían en la ladera), una era de tierra batida, y la hoguera solo de noche (de día el resplandor aditivo parecía un sol). (6) Troya: ninguna casa encima de Ideo o Peribea. (7) natSetup: el dios/ninfa del lugar no puede quedar en el patio de un edificio (Selinunte); su sitio se reserva en todos los mapas, no solo en los «early». (8) R.seed(): el generador se vuelve a sembrar tras construir los destinos (Atenas: buildIslands; Roma: buildRomaDests), así que retocar un mapa lejano ya no recoloca las casas de la ciudad. Huellas nuevas: Atenas ae676a4f, Roma 4d65f024 (2949 edificios). Los «árboles inclinados» del vídeo eran perspectiva con la cámara mirando abajo, no un fallo.
- v216 (Creta, 1.ª tanda): módulos 140 (herramientas: crDest añade un mapa cretense de tierra firme con su posición real, caminos, estelas con PSRC, personaje y vida; mnSite levanta un yacimiento minoico como ruina del 386 y como reconstrucción hipotética del 1600 a.C. sobre la misma planta, con el objeto «Imaginarlo»; columnas minoicas, cuernos de consagración, labrys, pithoi, kernos, frescos sencillos; gente minoica) y 141 (centro: Amniso, Arcanes y el Yuktas, Gortina, Festo y Hagia Triada, Comos). Cada yacimiento lleva su pad en cfg.pads para que el suelo quede plano (si no, la colina asoma por el patio). Los olivos de las ruinas solo fuera de la planta. Arreglos de paso: rc:mirador fuera de su mapa ya no falla; la estela del Eta «anopea» se llama eta_anopea (chocaba con la de las Termópilas).
- v217 (Forma Urbis, revisión lámina a lámina): láminas de Lanciani bajadas de Commons (con un entorno con commons/upload.wikimedia.org; la IP compartida da 429 a menudo). Revisadas las láminas 8, 9, 10, 14, 15, 16, 21, 22, 23, 27, 28, 29, 30, 34, 35, 36 y 42 frente al plano del juego. Corregido: Saepta Julia (de norte a sur junto a la Vía Lata), termas de Agripa (pegadas al sur del Panteón), Vía Recta y puente de Nerón (al norte del Panteón, z≈-650). Añadido (142_roma_lanciani.js, romaLanciani() desde romaCampus): termas de Nerón, teatro y cripta de Balbo, área sagrada de Largo Argentina, templo de Quirino, pórtico de Livia, jardines de Salustio, Lúculo y Mecenas, Macellum Magnum, circo vaticano. Bien según las láminas: foros (rotados ~30° con el Foro, coherente), isla Tiberina y puentes, Circo Máximo, Aventino y Emporio, Esquilino y puertas. Sin añadir, por posteriores al 80: estadio de Domiciano, termas de Trajano, Ludus Magnus, foro de Trajano. Huella de Roma actualizada.
- v218 (lista de la usuaria, 14/11): la pantalla de carga va en una esquina (abajo a la derecha; arriba en móvil) y deja pasar los clics; tamaño del texto ajustable (ACC.size 85-160 %, html font-size + px de diálogos; botones A−/A+ junto a los idiomas y en Accesibilidad); cigarras solo en verano, fuera de la ciudad, de 10 a 18 h y a tandas (una sola fuente: RD.snd ya no las repite); efectos un 25 % más bajos (master 0,6); tablillas de cera de verdad (waxTablet: díptico con cera escrita y estilo) en las escuelas y un montón en la mesa del maestro; saludos «¡Salve!/¡Ave!» en Roma y «¡Khaîre!» en Grecia, y las presentaciones romanas que empiezan con «Hola/Buenos días» dicen «Salve»; las obras de teatro cambian de escena cada 16 s de tiempo real mirando (Atenas y Roma); el templo de Tarquinii tiene escalinata y se sube a pie; antorcha en la mano del personaje en tercera persona (también a caballo); Emporiae rehecha según su planta (Neápolis alargada con Asclepieion, Serapeion, ágora y estoa, cisternas y espigón; Paleápolis con Ártemis de Éfeso; ciudad romana grande con foro, basílica, capitolio y domus; anfiteatro fuera de la muralla); Tarraco: circo flavio en obras entre el foro provincial y la ciudad baja, y estela del anfiteatro (es de hacia el 100, posterior).
- v219 (Creta, 2.ª tanda): 143_creta_este.js (Malia: palacio con kernos, graneros y cripta, Crisólaco; el Lasithi: cueva Dictea con hachas dobles y Karfi; Dreros y Lato: templo de Apolo Delfinio con la ley y los sphyrelata, ágora con gradas; Gurnia: pueblo minoico entero en cuadrícula; Praiso: eteocretenses, inscripción ilegible, Zeus Dicteo; Zacro: palacio con la sala de la cisterna, lingotes y colmillos, y el valle de los Muertos) y 144_creta_oeste.js (Cidonia: Kastelli micénico con tablilla en lineal B, arqueros, perros, membrillos, Dictina; la garganta de Samaria: cipreses, agrimi, díctamo, las Puertas, Tarra). Personajes con lección y pregunta: Licón (escrituras de Creta), Teodoro (primeras leyes), Ida (eteocretenses), Timócrates (micénicos). mnSite: las salas de dos pisos levantan ya el piso de arriba con ventanas (antes la azotea flotaba en Festo y Malia). Caminos: amniso-malia, malia-lasithi, malia-dreros, dreros-gurnia, gurnia-praiso, praiso-zacro, creta-cidonia, cidonia-samaria.
- v220 (Creta, 3.ª tanda): 145_creta_tercera.js: Moclos y Pseira (pueblo minoico con «Imaginarlo», tumbas con oro, taller de púrpura, islotes), Licto (ciudad doria; Damas enseña andreion y agela), Itanos y el palmeral de Vai (crPalm, Corobio en Heródoto IV 151), Falasarna (puerto cerrado amurallado, trono de piedra, el levantamiento del 365 d.C.), Aptera (Musas y Sirenas, a-pa-ta-wa, muralla), Eleuterna (piras de Orthi Petra, estilo dedálico; Euménides enseña la escultura dedálica). ARREGLO IMPORTANTE: egxSetup vaciaba EGX_OBJS al arrancar, después de construir los mapas de destino «early», y se perdían todos los objetos crx: (incluido «Imaginarlo») y lau: del Laurión desde v213/v216; ahora un envoltorio en 140 los conserva. Creta: 19 mapas de tierra además del de Cnosos y los tramos del Ida.
- v221 (vídeo comentado de Roma): la «niebla» del Foro eran los sprites de humo de los volcanes lejanos (108 isl3Smoke) que se quedaban en el origen (0,0) = centro del Foro: ahora nacen en su sitio y se ocultan lejos. Arco iris rehecho (090: anillo de 42° en el antisolar, rojo fuera, oculto tras edificios, solo con el sol bajo). Táctil solo con pointer:coarse o sin ratón (013 isTouch; ?tactil=1/0; cambio en Accesibilidad; aviso si aparece un ratón). Modo ligero automático si <24 fps 20 s (099 FPSW, ACC.liteAuto). Inicio: controles plegados en <details id=stCtr>, figura #stImg (Rafael en Atenas; Loba Capitolina en Roma con marcador @@LOBA@@ ← modelos/loba_capitolina.jpg, AÚN NO DESCARGADA: Wikimedia devolvía 429; LOBA_CAP tiene @@LOBA_AUT@@ por rellenar con el autor). Panel de controles ya no se abre solo (062). labelSprite ajusta ancho/letra (009). Cuadros con data-keys se responden con 1-9 (092). Pavo real: cola cada ~25 s, despacio (052). Vuelo: el cuerpo se inclina (040 AVATAR.pt/rl). Tejados: GABLE con cara inferior (005); basílica: tejado centrado (026); RF indexa triángulos de mallas grandes (091 rfBig/rfBigHits) e instancias >4000: ya se aterriza en los tejados de la ciudad. Sucesos (099 EVP): los trae una persona que se acerca. Ofrenda: +1 eusébeia/pietas la primera vez por templo (+2 cada 5). Valla con colisión en los andamios (074). Roca Tarpeya: peñascos de toba (142 romaTarpeya). 146_atencion_mas.js: atención por edificio entero (footprints), estatuas con el dios/personaje del lugar, puentes y ríos con nombre; nadar (rswTick, también en el Tíber); vegFix tras applyFlats (árboles al suelo y fuera de ínsulas); barca y embarcadero del Tíber junto al Emporio + Tiberino (romaTiberDock); esfera «Dido y Eneas» en Cartago. Río sin depthWrite (052). Matorral redondeado (115). Malla lejana del terreno hundida 12-25 m bajo la cercana (006: eran las «losas» rotas del Capitolio). Aceras que no se montan sobre otra calzada (031). Pueblo de los mapas con lago, fuera del agua (012 defineSimple: Nemi, Estínfalo, Galilea, Lerna). Puertas de salida de 7 m con dintel, radio 5,5 y sin muretes en el paso (012 gateClearWalls). Mausoleo de Augusto visitable (dromos, cámara, Res Gestae). Fascinum en relieve y pared en las popinas (104). Tarraco: anfiteatro provisional de madera (reconstrucción verosímil, señalada). Cartago: foro 14 m al sur (la escalinata del Capitolio chocaba), escalinata en los muelles (buildPort), franjas anchas más altas.
- v222: el cartel de arriba a la izquierda (#stats) se recoge hacia arriba a los 7 s y vuelve al cambiar de ciudad/estación o al llevar el ratón a la esquina (052 hudPeek). El caballo se monta con E (042; H solo llama y baja). Manta del caballo ceñida al lomo con rayos (040 horseCloth). Rótulo grande al entrar en una ciudad (146 cityHere/cityShow, #cityB): murallas en Atenas, romaInUrbs en Roma, núcleo urbano (I.town) en los destinos; en el modo Atenas el nombre griego se difumina en el traducido. Ojo: en el navegador de pruebas las transiciones CSS no avanzan y dt es pequeño (usar performance.now en los temporizadores).
- v223 (móvil): sin botón de salto a pie. Toque corto en el joystick (<250 ms, <12 px, salta al levantar el dedo) = salto en el sitio (062 endZ); toque corto con el otro pulgar en la zona de mirar = salto hacia donde vas (042 lt0/lmov; no en modo atención). #tJump solo visible volando (subir). Texto de controles táctiles actualizado.
- v224: presentación al elegir época (147_presentacion.js, envuelve chooseMode): cuadro a pantalla completa (Rafael en Atenas; en Roma modelos/vesubio_noche.jpg, cuadro aportado por el usuario, embebido con el marcador @@LOBA@@), texto #stIntro subiendo en perspectiva (estilo títulos de Star Wars), barco de carga (#ldBox) abajo en el centro; sin botones hasta que #go se habilita; luego «Un jugador» / «Multijugador (aún no disponible)» y, tras «Un jugador», «Historia» / «Libre» + enlaces (Volver, Cargar partida, Biblioteca, Cambiar de época). #goNet oculto. La pantalla #start antigua sigue debajo como respaldo.
- v225: el texto de la presentación sube con Web Animations sobre transform (compositor) dentro de un contenedor con rotateX fijo (.icrawlp): ya no se entrecorta mientras se construye el mundo. No volver a animar top/left en pantallas de carga.
- v227: calzadas, aceras y caminos (userData.drape: 031 romaRoadsDecor, 034 caminos de Atenas, 012 drapeStrip y caminos de las puertas) bajan con el terreno tras applyFlats (146 drapeFix): la calzada ante la Casa Dorada flotaba.
- v228: andar y correr (146, envoltorio de personWalk): rodillas (personKnees, solo a <28 m y 2 por fotograma) que se doblan al adelantar la pierna; al correr (amp>1) más zancada, rodilla más alta, más balanceo de brazos e inclinación (u._gl, en delta para no pisar otras rotaciones). No en sentados ni en cojos.
- v229 (148_aprender.js): menú › Aprender. 1) niveles de lectura ACC.lvl breve/normal/ampliada (recorta párrafos con «…más» / añade «Para saber más» con el resumen de la lección); 2) «¿Qué he aprendido?» (resumen de sesión desde LRN.sess, pregunta de repaso, descargar .txt; aviso cada 25 min); 3) repaso espaciado (state.lrn.rev: preguntas falladas vuelven a los 2 días con «un vecino curioso»); 4) mapa de conceptos (SVG por categorías, enlaces por términos del glosario); 5) línea del tiempo (años con o sin era; «ahora» y lo que aún no ha pasado); 6) glosario al pasar el dedo (.glt + #glTip en diálogos, avisos, fichas); 7) rutas por temas (state.lrn.route, columna de luz mtBeacon); 8) sin presión (ACC.calm: fallar = explicación + aprendida + repaso); 9) viajar tocando el plano (ACC.mapGo, clic en captura antes del de las estelas); 10) lectura fácil (ACC.easy: frases cortas con pictogramas y «Ver el texto original»). El cuerpo del diálogo se procesa cuando acaba el texto letra a letra (064 TW).
- v230 (149_atenea_minerva.js): Atenea junto a la Parthenos (huella 'Partenón', toW(3.5,6)) y Minerva ante la cella del templo de Júpiter Óptimo Máximo (huella, cx+4.2, cz+7.2). egxObj act 'am:talk'. Ámbitos h/m/s × 5 subtemas (AM_TOPICS atenas/roma), cada uno es un episodio epiStart con escenario AM_SET (grupos amGrp que cada fase muestra) y fases con fuentes. Cupo: 2 + 2·(nivel Sophía − nivel al conocerla) + ⌊avance/6⌋ (lecciones + sueños). need: id previo (historia cronológica) o n vistos del ámbito. state.diosa.{A,R}. Escuchar uno nuevo: +1 Sophía y vuelve el menú.
- v230 (150_hecate.js): Hécate Epipyrgidía (Alcámenes, Pausanias II 30,2) junto al templo de Atenea Nike; ofrenda en los hecateos de las puertas (Aristófanes, Avispas 804); en Roma, el compitum explica Trivia y los dioses de la puerta (Jano, Forculo, Cardea, Limentino).
- v230 (151_diez_ideas.js): rastro rojo y % explorado en el plano (state.dz.tr); cartas entre ciudades en renderOpts (state.dz.carta); informe descargable en lrnSummary y ?reto=tema arranca una ruta; Asamblea en la Pnyx cada 9 días 6-12 h / Senado en calendas e idus (DZ.crowd); riesgo de piratas/temporal al zarpar con ≥2 bultos (wrapper de sail); comentario según la ropa al abrir diálogo; filtro paso-bajo bajo techo (AUD.dzF, footprints); ACC.bigBtn y ACC.haptic; phCaption añade lugar cercano y fuente. El modo ligero automático ya existía (FPSW, 099).
- v231 (152_asamblea_senado.js): votar en la Asamblea (tribuna de la Pnyx, act 'asm:open', solo en días dzCivic): purificación, proboúleuma, oradores, pedir la palabra (Lógos), cheirotonía; temas: Paz del Rey, proxenía (imaginada, señalada), elección de estrategos. Roma: Senado en calendas e idus como hijo de senador (Suet. Aug. 38): Campania tras el Vesubio, el incendio, pedarii. state.asm.
- v231 (153_taller_templo.js): cantero (Partenón) / redemptor (Capitolio): señalar en un SVG las piezas del orden dórico o del templo romano (podio, escalinata), con respuesta a cada fallo y pregunta final griego/romano. state.tal.
- v231 (154_pruebas_aula.js): state.pt registra tiempo, diálogos, preguntas, plano y atascos (2 min en 12 m sin hablar); ?prueba=1 muestra «Terminar la prueba» con encuesta (se añade al informe dzReport). Primeros 8 min de partida nueva: lectura breve salvo que el jugador elija nivel (ACC.lvlChosen).
- v232 (156_hierba.js): hierba de verdad: InstancedMesh de matojos de 7 briznas (grGeo), radio 34/26/20 m (escritorio/táctil/ligero), celdas de 1,4 m con densidad por fbm, fuera de caminos, ciudades, agua, pendientes y campos sembrados (fieldAt: trigo y barbecho 0, viña 0,25, olivar 0,6). Shader propio en project_vertex: viento por matojo + ráfagas que recorren el campo, se aparta al pasar (uP). Normales hacia arriba y gl_FrontFacing→true para que la cara trasera no salga negra. Colores por estación (grPal).
- v232 (155_vegetacion.js): copas con normales de elipsoide (vegPrep), oscuridad pintada abajo y dentro (atributo aAO; si falta vale 0), luz de borde, temblor de hojas; matas deterministas (hash) al pie de olivos/pinos/plátanos. 052 cropTex: espigas estrechas con barbas y hojas en trazo (antes óvalos).
- v233-234 (156_hierba.js): briznas más bajas (h 0,22-0,44) y más matojos (c.d·8); capa de suelo verde (GRG) bajo la hierba: malla de la rejilla de la hierba, alfa por densidad suavizada (atributo aA), colores por estación, se reconstruye con la hierba.
- v235 (157_llegada.js): partida nueva del modo Libre → guía (Lisias / Gaya) en lugar del tutorial de carteles (envoltorio de tutStart). Etapas: talk (pritano/tacito) → dream (orestes/sabinas) → god (Atenea/Minerva, con puntos de paso) → map → end. Avanza con obDone; el guía espera si te alejas, aparece en el siguiente punto si se atasca; recordatorios de teclas solo tras 12 s parado. state.ob.
- v235 (158_honra.js): honra/dignitas = suma derivada del estado (lecciones×3, lugares, sueños×2, diosa×2, cartas×3, votos×3, taller×4, niveles de cualidades×2). Seis honores por modo (HON_R) con ceremonia (vmS) y fuente; página en el menú (gmRight) y en el informe del docente. state.hon.r.
- v236 (159_personas.js): al cargar el GLB (envoltorio de betterTrees) se rehacen P_head (cabeza con mandíbula, nariz, orejas y cuello; la cara a z≈0,10 para que encajen P_eyes y faceGeo), P_hair_m/f (casquete con línea de pelo; moño y cinta en mujeres), P_arm_l/r (tubo con codo y muñeca + mano con pulgar) y P_himation_f (espalda + caderas + extremo cruzado); normales suavizadas en la ropa (p2Smooth). 128_gestos: la esfera del codo lleva atributo color (antes salía negra con el material de piel).
- v237 (160_voces_musica.js): accSpeak con perfil de voz (vzProfile: divinidad, niño, mayor, mujer/hombre → pitch, rate y voz es-* femenina/masculina si existe); el guía habla con voz infantil si ACC.auto. Música: lira al abrir la diosa (amTalk), fanfarria de aulós al subir de honra (honCheck), bordón durante los sueños (MM.drone), murmullo (sfxPhrase) junto a la multitud de la Asamblea/Senado.
- v238 (161_rendimiento.js): caché en IndexedDB ('nostos-cache', clave isl-<NOSTOS_VER>-<modo>) de alturas y colores de buildIslandMesh y buildTerrain recién construidos; ldRun espera a leerla (máx. 1,5 s) y la guarda al acabar y en pagehide. Medido en el navegador de pruebas: segunda carga Atenas 15,3→7,8 s, Roma 19,0→9,0 s; sumas de alturas y colores idénticas con y sin caché. Cambiar el código invalida la caché (la versión es el hash del contenido).
- v239 (162_panel_docente.js): el informe (dzReport) termina con «--- datos para el panel del docente ---» + JSON (pdData). En el modo profesor, botón «Panel de clase» (pdOpen): arrastrar/elegir informes, tabla por alumno (el más reciente por nombre+modo), medias, atascos más comunes, encuesta, exportar CSV (; y BOM para Excel). Sin servidor.
- v240 (fuente/i18n/61_novedades_2026.txt, ~790 entradas): catalán e inglés de Atenea/Minerva (menús y temarios), Asamblea, taller, guía, honra, Hécate, cartas, aprender, accesibilidad, informe, encuesta y panel. Fallo del constructor arreglado en `i18n.py` (rewrite): un texto justo detrás de una palabra (`return'…'`) quedaba `return_t(…)` y rompía el juego al llegar ahí; ahora deja un espacio.
- v241 (orden interno): `herramientas/indice_modulos.py` escribe también `fuente/codigo/ENVOLTURAS.md` (216 funciones ampliadas, 310 capas, con módulo y línea de cada capa, en orden). `comprobar.js` revisa además las envolturas (falla si apuntan a algo que no es una función o un let/var; avisa si no llaman a la original) y las traducciones pegadas. Dos sustituciones que parecían envolturas (eduCode en 111, epiWild en 093) son ahora asignaciones explícitas con comentario.
- v242 (163_atencion_calles_roma.js): el modo atención reconoce todos los altares de los lares compitales, fuentes (lacus) y miliarios de las calles de Roma (antes solo el primero de cada clase tenía ficha). 031_roma.js los apunta con atReg; textos nuevos `compitum` y `lacus` en ATX_DEF (Plinio 3, 66 y 36, 121; Festo s. v. pilae; Frontino 78, marcado como futuro).
- v243 (164_girarse_al_hablar.js): al abrir un diálogo, el personaje gira todo el cuerpo hacia el jugador (antes solo la cabeza, ±0,9 rad en 128_gestos); al cerrar, a los 2 s vuelve a su orientación (userData.turn0), salvo que su rutina lo haya puesto a andar. Va colgado de uxTick.
- v244 (165_atencion_mas_objetos.js): recuento de objetos sin ficha del modo atención (scratchpad tools/t_scan.js con TRACE=1: envuelve THREE.Mesh para saber qué función crea cada malla). Fichas nuevas en ATX_DEF y atReg donde se construyen: maenianum (031, balcones), velarium y cippus (031, anfiteatro), vomitorium (086), macetas y letrero (102), drywall (005 buildCountryside, 1 de cada 3 tramos), wtower, tambores, estelaf y puesto (011), puesto (034), neosoikos (074, Zea), y publico (atxCrowdScan: busca una vez tras la carga los cilindros 0,2/0,26×1,15 del público y apunta uno cada 12 m). Descartado: tejas, puertas y ventanas de casas, personas y animales, estelas de lugar (ya son PLACES).
- v245: (M4) 166_repaso.js, repaso espaciado: state.rv.l[id]={s,due}; intervalos RV_INT=[1,3,7,14,30] días de juego; la pregunta (quiz del PNJ) la hace otro PNJ en el diálogo (renderOpts) o Aprender › Repasar (rvOpen, gmRight); aviso diario (uxTick); línea en dzReport y campos en pdData. (M5) 167_indice_fuentes.js: sección «Índice de fuentes» en la Biblioteca (libSections/libPlain/showArticle envueltas): FI_AUTH con 60 autores, fechas y regex; clasifica anterior / de la época / posterior respecto al año del juego; cuenta citas en artículos, ATX_DEF y AM_TOPICS. Las regex de autor buscan nombres en castellano.
- v246: (M3) herramientas/pruebas/recorridos.js (todo.sh --navegador --recorridos): BFS a pie con tryMove en rejilla de 1,5 m (Uint8Array, por tandas; pasos de 10 cm donde el suelo sube mucho, como un fotograma), ventana pequeña y modo ligero (si no, Roma agota la memoria). Resultado: Atenas 226/226 y Roma 287/288 (Minerva: falso positivo de la rejilla, comprobado a mano). Arreglo: la rampa de los Propileos (001_terreno.js) llega a lo alto en x=-140 (antes -122, y la roca obligaba a trepar 8 m). (M11) 168_saltar_muretes.js: «E · Saltar el murete» si delante hay un obstáculo de 0,35-1,4 m, libre por encima y con suelo libre a <2 m; salto con vy justo, sin colisiones durante el salto (tryMove envuelto), ladeo de cámara (GF.roll) y del avatar. vtHit: las piezas chunked guardan la boundingSphere en coordenadas de mundo y el raycast de three falla; se prueba el rayo contra la caja de cada pieza en sus coordenadas.
- v247 (M6) 169_curriculo.js: CUR_S (7 bloques: Geografía e Historia ×4; Cultura Clásica, Latín y Griego ×3) y CUR_CAT (categoría de lección → bloques; las categorías van como valores para que se traduzcan igual que en LESSONS). Línea en dzReport, campos cur/curT en pdData y tabla «Por saberes del currículo» con lo menos trabajado en el Panel de clase. Relación orientativa, sin códigos oficiales.
- v248 (M9) 170_consecuencias.js: state.cq {ev,told,rec,votes}. Hechos (cqAdd): votos de la Asamblea/Senado (asEnd envuelto, reacciones en CQ_VOTE por opción), cartas entregadas y lecciones con personajes históricos. Al abrir un diálogo, quien vive a <500 m de un hecho lo comenta una vez. Recomendación («¿Conoces a alguien…?») si ≥6 lecciones, honra ≥15 y ese PNJ ya te enseñó: señala (mtBeacon) a alguien del bloque del currículo menos trabajado; al llegar, saludo especial y +1 Kléos.
- v249 (M10) 171_mision_grupo.js: misión de grupo en línea (Atenas: banquete con crátera, vino y agua, reunión en «Tu casa»; Roma: cena con comida, pan, agua y el último invitado, reunión en el triclinio de la domus). Estado por jugador en la presencia (campo q, añadido en netPresence de 045): {m, r:{papel:0|1}}. Se completa con todos los papeles conseguidos, ≥2 jugadores que han colaborado y todos a <15 m del punto de reunión. Botón «Misión de grupo» en el panel de la sala (netList envuelto).
- v250 (M2): la caché del relieve (161) ya no usa la versión en la clave sino TERRAIN_SIG (@@TSIG@@), firma que calcula construir.py con el código de los módulos que definen o envuelven las funciones de altura y color del terreno (de 900 y 161, solo esas líneas). Una versión nueva que no toca el terreno conserva la caché: medido en Atenas, relieve de 8,3 s → 0,9 s tras una actualización. La primera carga en un navegador nuevo sigue igual (diferir los destinos cambiaría la altura de su contenido).
- v251 (M7) 172_interiores_roma.js: Panteón (029: bloque de entrada con puerta, rotonda noCol y anillo de colisión con hueco al norte; pantheonInterior: muro y cúpula BackSide con óculo, suelo, 7 hornacinas, estatuas de Marte, Venus y el Divino Julio, ficha de la cúpula con el anacronismo de Adriano), Termas de Tito (029 llama a termasInterior en lugar del bloque macizo: vestuario, templada, caliente, fría con piscinas, labrum y bancos; termTick reconoce el orden apo→tep→cal→fri aunque se cruce la fría), Basílica Julia (basilica() con o.hollow → basilicaInterior: nave con pilares, arcos al Foro, suelo, cuatro tribunales, tres peldaños; pleito de testamento inoficioso, juiOpen). OPEN_FP incluye Termas de Tito y Basílica Julia. Bajo techo se oculta la lluvia (intInside).
- v252 (vídeo 16-11, 173_arreglos_video.js): toast deja 2 visibles; bajo techo (dzUnderRoof, intInside, hdIn) se ocultan la lluvia y los pájaros; rfFloor envuelto: en la ciudad, sobre terreno desnudo y fuera de cuevas, los pies nunca bajo la malla visible (meshH; en el Capitolio la malla quedaba hasta 4 m por encima de floorAt y el jugador se hundía y veía la colina «flotar»); peñascos de la roca Tarpeya (142): la deformación se calcula por posición, no por vértice (IcosahedronGeometry no indexada: se rompían en triángulos sueltos). Modo atención: rostral, rostra, st_honor (8 estatuas del Foro), tesoro/aerarium (tpDecorate envuelto), andamio (urbScaffold envuelto); una columna de orden genérico cede ante una ficha concreta a <3 m (atCands).
- v253 (juego dinámico, 174_movimiento_dinamico.js y 175_actividades_dinamicas.js): D1 aguante AGL (v2Spd envuelto: sin aliento no se corre; fuentes recuperan ×4; barra #agBar); D2 trepar (clProbe, encadenado a vtProbe; 0,65-2,4 m con suelo llano arriba); D8 a caballo, Espacio salta (jump envuelto; vtTick envuelto para probar montado); D3 ladrón que huye (thfSpawn: tras el robo nocturno de 091 y carterista de día en mercados); D4 carreras (Circo Máximo: 2 vueltas contra 3 cuadrigas por circPath sobre ROMA.circus; Atenas: tramo final de la lampadedromía Dípilon→Doce Dioses→Eleusinion→Propileos); D5 recados contra reloj (opción en renderOpts); D6 incendio con cubos (fireStart en una casa a 40-140 m, E en fuente/E en el fuego); D7 tabas (taliOpen, opción con PNJ no históricos); D9 noche (Roma: 5 carros por ROADS; Atenas: el guardián cobra 1 óbolo en las puertas); D10 búsqueda del tesoro por inscripciones (HUNT, tablilla junto a la Stoa Basileios / templo de Cástor). huntSetup registra también los puntos de salida de las carreras. Ojo: había una nightTick en 064; la de aquí es dynNightTick.
- v254 (M8) 176_personas_variedad.js: glbPart envuelto marca cada pieza (userData.part). pvSetup (paso tras huntSetup) varía a los transeúntes (walkers) con un hash del índice (sin R): ~11 % niños (escala 0,64-0,76, sin barba), ~16 % ancianos (pelo y barba grises o blancos; algunos calvos), complexión ancha/delgada, y en mujeres moño o cinta. pvTick: a >75 m de la cámara se ocultan ojos, cara, barba y mangas de transeúntes y PNJ.
- v255 (12 propuestas) 177_oficios.js: minijuegos de oficio en MG_SPOTS (egx `mg:*`, paso mgSetup): torno (mgPotter), forja (mgSmith), horno (mgBaker), copista (mgCopy, MG_COPY), tablilla de cera con reconocedor de trazos (tabOpen/tabRecognize, plantillas TAB_L) y cocina (cocOpen, COC; COC_TRAMPA como lista de pares para que también se traduzcan los ingredientes anacrónicos). Ayudas mgz/mgPay/mgBar/mgBtn.
- v255 178_competir.js: atletismo (athOpen/athRun, ATH_EV; récords en cpz().rec), debate en la Asamblea o los Rostra (debOpen, DEB, 4 pasos, gana con ≥5) y teatro (teaOpen, TEA: máscara y frases en orden). CP_SPOTS + cpSetup; egx `cp:ath|deb|tea`.
- v255 179_coleccionar.js: monedas (COINS, 10 por modo; coinGive/coinRandom/coinAlbum/coinShop; hallazgos al azar con coinTick, más con perro; mgPay y huntTick envueltos dan moneda), cuaderno de viaje (CUAD_K, cuadTick apunta rincones del registro de atención; cuadOpen), perro (dogAdopt/dogSpawn/dogTick; muerde al ladrón y lo frena). coSetup pone cambista y vendedor de cachorros; Aprender lleva «Álbum de monedas» y «Cuaderno de viaje».
- v255 180_aula_y_grupo.js: modo examen (exCreate en el modo profesor da un código base64url y un enlace `?examen=`; exStart/exOpen; el primer intento de cada pregunta se apunta envolviendo answer; lugares por cercanía en exTick; resultado en dzReport, pdData y una tabla «Exámenes» en pdRender). Concurso en línea (qzOpen: 5 preguntas sembradas con el código de sala y la ventana de 2 min; NET.qz y la pista de la búsqueda del tesoro viajan en la presencia `q2` de netPresence, 045; netList envuelto muestra el botón y el progreso). Accesibilidad: ACC.cb (verde→azul), ACC.subs (capSay: fuego, ladrón, carros, trueno, perro) y ACC.pauseT (clock.speed=0 y se restaura).
- v256 181_materiales.js: mfx(mat,kind) encadena al sombreador de cada material de edificio ('b' tono por edificio + suciedad en el primer metro según un mapa de alturas del terreno (mfxBake, 960 m alrededor del jugador, se rehace a 260 m) + regueros; 'm' además brillo suave del mármol; 'k' bronce y oro con brillo del sol (con getShadowMask) y reflejo del cielo; 'g' blancos sin textura con color por instancia: grano de piedra). mfxScan recorre la escena al arrancar y cada 8 s. Tejas (#934830) y sillares (#d9cfbd) pasan a triplanar. Desactivado con ACC.lite. Visor de modelos: mvOpen() (#debug o ?visor=1), MVW.
- v256 182_relieves_y_detalle.js: entablature envuelto (rlvAdd): triglifos, tenia, régulas y mútulos en el dórico, en las mismas posiciones que la textura FRIEZE; fajas y dentículos en el jónico; dos mallas por edificio. TLOD: chunked envuelto registra las copas (T_*_crown, T_cypress); tlodTick pasa cada 0,5 s los árboles a menos de 70 m (45 en móvil) a una InstancedMesh de detalle (tlodHiGeo: racimos sobre la superficie de la copa) y los oculta en la sencilla con escala cero (matriz original en userData.tlodOrig).
- v256 183_ropa_y_figura.js: personMat envuelto: la tela pinta pliegues con el atributo aFd (cos y sen del ángulo alrededor del cuerpo, caída, número de pliegues; figFold). Mangas nuevas (figSleeve, tubo que cae del hombro, con color de vértice propio y P.ao=1). Extremo del manto femenino en diagonal (figSash) y vuelta de caderas más baja por la derecha. Público de las gradas: chunked envuelto reconoce el prisma CylinderGeometry(0.2,0.26,1.15,5) y pone figura sentada + cabeza (color de piel) + pelo. 159 p2Arm: brazos algo más gruesos.
- v257 Personajes hechos en Blender. herramientas/blender/personajes.py (Blender como módulo: /opt/bvenv con `pip install bpy==5.3.0`; se ejecuta con `/opt/bvenv/bin/python herramientas/blender/personajes.py`): esqueleto de 19 huesos; cuerpo con modificador de piel; cabeza esculpida (head_shape) con zonas subdivididas en nariz y ojos, aberturas de los ojos con globos oculares, párpados en relieve, cara pintada en UV cilíndrica (skin_tex: luces y sombras, cejas con trazo, labios); pelo y barba con volumen que se afinan hasta la piel (hair_weight/hair_shell); prendas como rejillas ajustadas al torso sin brazos (garment, torso_bvh, over=), mangas jonias (ionic_sleeve), extremos del himation (drape_end, drape_weights), hombreras (shoulder_flap), grebas abiertas por detrás (limb_shell gap), sandalias; hide_covered borra lo tapado (piel bajo la ropa, quitón bajo el manto, pelo bajo el casco) tras asignar pesos. Animaciones andar/quieto en pistas NLA con su slot (Blender 4.4+). Exporta modelos/personaje_<k>.glb (visor) y personaje_<k>_juego.glb (decimate por pieza, RATIO; ~12 000 triángulos, ~620 KB). herramientas/blender/visor.html (?pj=&cam=frente|lado|tres|cerca|cara|perfil|hombro|pies&anim=&t=&juego=1&solo=) y las comparaciones de cada ronda (comparacion_*.png).
- v257 184_personajes_blender.js: #glbpj1/#glbpj2 (construir.py → @@GLBPJ1@@/@@GLBPJ2@@). bpParse (asíncrono, unos segundos tras arrancar) → bpMats (Lambert/Phong con skinning:true, imprescindible en r128) → bpClone (clona con su esqueleto) → bpMake(kind,c) tiñe himation/quiton con los colores de la persona. makePerson envuelto guarda userData.cfg; bpSwap sustituye en Atenas a transeúntes (bpKind) hasta BP.MAXC, y bpPatrol añade 4 hoplitas por el ágora. personWalk envuelto: la animación va con la fase del paso; bpTick solo anima a menos de BP.R m. userData.arms son objetos vacíos para no romper a quien mueva brazos.
- v258 Siete personajes de Blender: ciudadano, hoplita, mujer (quitón jonio, himation, moño y cinta), obrero (exomis, cinturón, pilos) en Atenas; togado (túnica y toga), romana (túnica, estola con tirantes, palla) y legionario (lorica segmentata con lorica_tex, galea, scutum, gladius) en Roma. `personajes.py -- tipo1,tipo2` genera solo esos. La versión del juego (RATIO × 0,74) pasa por herramientas/blender/compactar_glb.py (pesos a bytes, normales a bytes con signo y UV a 16 bits con KHR_mesh_quantization). construir.py los incrusta como #glbpj_<tipo> comprimidos con gzip (@@GLBPJ@@); 184 los descomprime con DecompressionStream, carga solo los del modo (BP_MODE) y sustituye según bpKind con topes BP_CAP. atenas.html 13,92 MB (comprobar.js exige < 14).
- v259 Caras y torso nuevos. head_point/head_mesh: la cabeza ya no es una esfera deformada sino un sólido de secciones con medidas reales (tablas HF/HW/HB de fondo delante, medio ancho y fondo detrás por altura, HP forma de la sección), con nariz, labios, mentón, cuencas y pómulos sumados en el frente; HEADFEM suaviza rasgos en las mujeres. Contorno de los ojos llevado a la curva de la almendra (sin escalones). Globos con UV frontal centrada en cada ojo (antes miraban hacia fuera: estrabismo). Orejas con concha y hélice, con la textura de la cara. hairline: alta en la frente, cubre la nuca. Torso en V: nudos lat/pec/bk en body_mesh y más fondo de pecho y espalda. hide_covered del cuerpo con maxd 0,05. RATIO × 0,62.
- v260 Revisión del relieve de los 186 mapas (herramientas/pruebas/terreno.js: compara terrainH, floorAt y la malla en una rejilla de cada mapa; salto = más de 70° entre vecinos dentro del cuadrado jugable, sierra = lo mismo en los montes del borde, desfase = la malla visible y el suelo difieren >0,5 m fuera de edificios). Hallado: paredes de 13-43 m donde los caminos de salida suben a la puerta en terraplén (22 mapas: Horcas Caudinas, Taigeto, Liceo, Egio...), la sierra del borde cortada en vertical en la orilla (~70 mapas con costa), desfases de 1-5 m en las laderas de Atenas (resolución de la malla), colinas de Roma en forma de caja y relieve esquemático (cúpulas lisas, conos con costura en estrella). 185_relieve.js: reliefPost(I,H,...) se llama en buildIslandMesh sobre la rejilla de alturas, antes de pintar y de colocar nada: crestas (ruido «ridged») y barrancos orientados según la pendiente (ondas de Gabor, reliefGully) en los montes, y reliefLimit: límite de pendiente de 55° como media de recortar y rellenar (chaflán en 8 direcciones), sin mover los solares (reliefMask; los caminos se libran del detalle, no del límite). recarveIsland envuelto: tras excavar un río se vuelve a limitar la pendiente dejando fijo solo el fondo del cauce. islandBase: contorno de los montes (blobs) deformado con ruido. Color: fondos de barranco más verdes, crestas más claras. Además, otra pasada del límite tras applyFlats (fijos: planta de los edificios y rellano rebajado) y en reliefMask con H solo cuentan como solar los puntos que siguen a la altura del solar (un camino que lo atraviesa lo deforma). Resultado (terreno.js): Atenas 50 → 4 mapas con avisos, Roma 42 → 3; quedan las dos ciudades (acantilados de la Acrópolis y colinas de Roma, por hacer) y restos de 2-22 puntos en Lasithi, Samotracia, Caudium y Cirene, entre la planta de un edificio y el terreno vecino. Coste: ~33 ms por destino la primera carga (RELIEF.ms); luego, la caché del relieve.
- v261 186_caras_cuerpos_y_estatuas.js. Caras: fvMove deforma la cabeza de Blender (y orejas, ojos, pelo, barba, moño y cinta con el mismo campo, para que encajen) en coordenadas del modelo (ojos y=1,663, nariz z=0,127, mentón 1,545; cuello <1,51 y coronilla quietos); 8 tipos (FV_TYPES: clásica, aguileña, chata, cuadrada, fina, redonda, huesuda, mentón fuerte) ×1,5 en hombres, ×0,8 en mujeres, más jitter; geometrías compartidas en FV.geo por tipo/variante. bpVary (envuelve bpMake): tipo de cara, tono de piel (FV_SKIN; mujeres más claras) y pelo (FV_HAIR) tiñendo materiales, y altura/complexión con la escala de la raíz (medias de esqueletos áticos: 1,68 m hombres, 1,56 m mujeres, ±5 %); la animación tiene pistas de escala, por eso no se escalan huesos. personajes.py skin_tex: sombreado pintado de la cara ×0,75 (hombres) y ×0,5 (mujeres), tez clara y colorete en mujeres (Jenofonte, Económico X 2). Estatuas: makePerson envuelto; stKind reconoce las figuras de piedra o metal (piel y ropa de mármol, oro o bronce; el bronce exige piel del color de la ropa o attrRoles); cuando cargan ciudadano, mujer y hoplita (también en Roma), stSwap crea bpStatue a la altura y en el sitio de cada una (salvo las que tienen algo colgado, p. ej. la Nike) y stbTick las muestra a menos de 150 m. Mármol pintado con stPaintMat (textura mezclada con mármol; tela clara pintada con pigmentos ST_PIG: azul egipcio, malaquita, cinabrio, ocre, púrpura; la toga, blanca), bronce Phong con ojos incrustados, crisoelefantina oro y marfil. Atenea: la mujer con casco, cimera, escudo y lanza del hoplita injertados por nombre de hueso (stGraft). 74 estatuas cambiadas en Atenas.
- v262 Móvil: antes bpSwap cambiaba una sola vez, con tope por tipo (la mitad en táctil, un tercio en modo ligero) y nunca en los destinos (x>8000): en el móvil casi no se veían. Ahora cada transeúnte admitido lleva las dos figuras (root de Blender y old, la sencilla, hija del mismo grupo; personWalk anima la sencilla cuando se ve); bpLod (cada 0,3 s) enseña la de Blender en los BP.K más cercanos a menos de BP.VR (40/140 m; táctil 22/90; ligero 14/60) y bpSwap se repite cada 4 s (BP.MAXT 220/140/100). bpGunzip: inflado propio cuando no hay DecompressionStream (Safari anterior a iOS 16.4); comprobado byte a byte, 12 ms por personaje.
- v263 Personajes con nombre y cualquier persona del juego (makePerson registra en NPB.all; no transeúntes ni estatuas): candidatos cada 3 s; la figura de Blender se crea al entrar entre los NPB.K más cercanos (14/8/6) a menos de NPB.R, dos por vez, y se suelta pasado NPB.MAXB (60/24/16). La sencilla pasa a un contenedor (figuraSencilla) que se oculta; las piezas que el detalle por distancia añade después también entran en él, y cada fotograma se vuelve a ocultar (el detalle por distancia las encendía: figura doble). Igual en los transeúntes (old). Roma: hombres sin toga con manto → togado con la toga teñida del color del manto; sin manto → obrero (se carga también en Roma). Canas: pelo y barba grises sin textura. Sentados (userData.sitting): figura sencilla.
- v264 personajes.py: ionic_sleeve con cúpula que cierra la manga sobre el hombro (antes, tubo de 10 cm abierto arriba: se veía por dentro); drape_end con el lado de la tira fijo (x) y sin cambiar de sentido (antes se daba la vuelta donde el camino era casi vertical: una X a la altura de la mano en togas, himation y pallas).
- v265 Relieve real (prueba): herramientas/relieve_real/dem.py lee teselas Copernicus GLO-30 (copernicus-dem-30m.s3.amazonaws.com; tifffile), suaviza con una gaussiana de 1 punto (borra pueblo, carretera y aparcamientos de hoy) y escribe 187_relieve_real_datos.js (DEMDATA: rejilla cada 30 m en decímetros, int16, base64; unos 6 KB por mapa). 188_relieve_real.js: islandBase envuelto (Catmull-Rom; norte -z; escala 1:1; el suelo no baja de 1,5 m) y pad envuelto (los solares de altura fija toman la del relieve). Olimpia: templo de Zeus (37,63797 N; 21,63010 E) en (20,10); Cladeo 60 m más al este (unos 200 m al oeste del templo, como su valle) y Alfeo unos 370 m al sur del templo. Delfos: templo de Apolo (38,48222 N; 22,50111 E) en (-150,-40): el santuario se desplaza 150 m al oeste (P en delfosPlus y los solares de 035) y la Castalia (310,83), el estadio (-416,-225) y Atenea Pronaia y su tolo (471,167 y 431,175) van a su sitio real respecto al templo; las Fedríades ya no son dos cajas: son las del relieve. En 185 el detalle inventado se reduce a un tercio en estos mapas (I.dem). Huella de Roma: tres bosques de destinos lejanos (Soracte, Sila, Caudium) buscan sitio según el relieve en el momento de construir cada mapa, y eso depende de la velocidad de la carga: su posición puede cambiar sin tocar nada.
- v266 Juego repartido en archivos y relieve real en los 184 destinos. construir.py: además de Nóstos.html, escribe datos/<id>.txt (los <script> de datos: glb, glb2, glbpj_*, rafaelimg, lobaimg, demdata) y datos/juego.js (el código), y atenas.html queda con esos <script> vacíos con data-src y un cargador que los rellena con fetch (con ?v=versión) y después ejecuta juego.js. comprobar.js mira la sintaxis en Nóstos.html y que ningún archivo de datos/ pase de 15 MB. Relieve: herramientas/relieve_real/mapas.js saca del juego (con ?sinrelieve=1) cada destino; dem_todos.py lee del servidor de Copernicus (rasterio, /vsicurl) solo el trozo necesario, lo suaviza y alinea (desplazamiento de hasta ±600 m: costa real con la del juego y solares en llano) y escribe modelos/relieve_real.json ({modo:{id:{x0,n,st,b,cs,e0,off,ll}}}), que construir.py incrusta como #demdata (y entra en la firma del relieve). 188_relieve_real.js: demGet por modo; con costa (cs) el mar del juego (solo el unido al borde, demSea) se mezcla con el relieve real en ~60 m. Delfos y Olimpia conservan su ajuste a mano (MANUAL en dem_todos.py). vegTop(I): el límite de los árboles con relieve real es 2.300 m de altitud (antes I.H*3+60; con el relieve real dejaba sin bosque los mapas de montaña y desaparecían sus lugares, p. ej. bosque_taigeto). Unión de teselas: sample() llega hasta el borde de cada tesela (antes quedaba una franja de 30 m a altura 0: el Etna y Emona tenían paredes de cientos de metros). Error de v265 corregido: un comentario se tragó una línea de reliefPost y el detalle y el límite de pendiente no se aplicaban; ahora un fallo ahí sale como error de consola (y lo ven las pruebas).
- v267 Personajes con muchos más polígonos. personajes.py: cuerpo con subdivisión 2; bordes del pelo, la barba y las cejas ajustados al contorno (bisección sobre head_point); mangas jonias cerradas con una cúpula; la tira del manto (drape_end) ya no se retuerce; piel más clara en mujeres. Exporta tres versiones: personaje_<k>.glb (completa), _alta.glb (39–50 mil triángulos, ~1–1,2 MB, JPEG 70) y _juego.glb (11–12 mil). construir.py: datos/glbpj_<k>_alta.txt con data-lazy (el cargador no los trae al empezar; bpBytes los pide al necesitarlos). 186 BPH: a los 4 s de estar listo carga las altas y pone su geometría a las BPH.N personas más cercanas (6; 3 en táctil; 0 en modo ligero) a menos de BPH.D (16 m), andantes, PNJ con nombre y estatuas; con caras FV se deforma también la alta. 188: un solar con altura fija en el mar del juego (llegada o muelle ganado al agua) la conserva (antes ostia, corinthus, ephesus y antiochia de Roma tenían la llegada a -9, en el agua).
- v268 Carga por partes. El cargador de atenas.html solo espera al código (datos/juego.js, con su porcentaje) y adelanta la descarga de lo que sirve a las dos épocas (data-pre: glb, glb2, rafaelimg, lobaimg → window.__pre). El juego pide cada bloque al necesitarlo con datoGet(id) (000_inicio.js; en Nóstos.html los bloques ya están dentro y se devuelven sin más): chooseMode espera glb, glb2 y demdata_<modo> antes de bootWorld y adelanta los personajes de su época; bpBytes, las versiones altas y las imágenes de la presentación (037, ahora let RAFAEL_SRC/LOBA_SRC que se rellenan al llegar) también van por datoGet. El relieve real va en un bloque por época (demdata_atenas, demdata_roma; demData lee el de MODE). Cada archivo de datos/ lleva en ?v= la huella de su contenido (sha1, 10 cifras): al publicar, el navegador solo vuelve a descargar los que cambian. En Atenas no se descargan los personajes ni el relieve de Roma; en Roma, los de Atenas solo para las estatuas, al rato.
- v269 Ríos por los valles reales (188_relieve_real.js). addRiver, en un destino con relieve real, si el trazado original se corta (riverReach: el agua solo baja y addRiver corta donde el terreno sube más de 10 m sobre ella), busca el fondo del valle hasta 220 m a cada lado (riverValley: programación dinámica con la altura, un coste por desviarse y +400 en solares, estelas y edificios, riverHit) y elige, entre el original y el del valle en los dos sentidos, el que llega más lejos sin pasar por nada. Los que ya llegaban enteros no se tocan; keep:1 deja fijos el Cladeo de Olimpia, el Nilo y el meandro del Adigio en Verona (riverRibbon admite un 4.º argumento keep). Antes/después (puntos del río que quedan): Esparta 7→35 de 35, Éfeso 13→41, Sardes 25→41, Liceo 8→25, Itome 46→173 de 179, Ilerda 18→31, Emerita 8→17, Médulas 4→31, Tibur 5→31, Antioquía 13→21, Esmirna 21→25, Samaria 21→27; el Peneo de Tempe queda en 13 de 29 (el valle real es una garganta). r.n0 y r.ex (lo más alto del terreno sobre el agua) quedan en cada río para revisar. Huella de Roma actualizada: la estela del bosque de la Sila se corre para dejar sitio al río. ?sinvalle=1 desactiva el ajuste.
- v270 Traducción por prioridad de uso (M1): fuente/i18n/20_prioridad.txt con unas 1.200 frases: los dos modos Historia enteros (STORY_ATENAS, STORY_ROMA y sus finales), la guía del diario, el modo foto y, además, de lo que más se ve (HTML fijo, tutorial, carga y su barco, partidas guardadas, viajes por los caminos, modo profesor, inventario, vestuario, maestros y amistad, antorcha, odre, tablilla, ofrendas, títulos de las zonas de sueño). Unas 170 cadenas que no son texto (CSS, SVG, ids, pasos internos de la carga) pasan a no_traducir.lst. Quedan unas 20.200 cadenas (1,7 millones de caracteres): sobre todo diálogos de personajes, estelas, episodios y textos de los destinos. Roma ciudad: el relieve de RHILLS ya coincide con las alturas antiguas (Foro hacia 12 m s. n. m.) en el Capitolio, el Arx y el Palatino (±2-5 m); el Quirinal, el Viminal y el Esquilino quedan unos 10 m bajos, pero subirlos empinaría laderas con distancias a la mitad y movería solares de altura fija (domus del Celio a 31,6): se deja así.
- v271 Fase B de los modelos 3D, plantas: herramientas/blender/plantas.py hace en Blender las copas de detalle de los árboles cercanos (H_olive, H_pine, H_plane, H_cypress: 42-48 racimos de icosfera deformada con ruido, ~3.500 triángulos; en la caja [-0,5,0,5]×[0,1]×[-0,5,0,5]) → modelos/plantas.glb y plantas_juego.glb (normales en 8 bits), que construir.py incrusta con gzip como #glbpl (data-lazy). 182: plHiGeo(lo,crown) estira la copa de Blender a la caja de la sencilla (el ciprés desde 0,3 m, encima de su tronco), deja dentro la sencilla encogida, inclina las normales hacia fuera de la copa (60 %: sin facetas) y pasa por vegPrep; plLoad la trae la primera vez que TLOD necesita una copa cercana y, al llegar, cambia la geometría de las que ya estaban; mientras tanto, tlodHiGeo. QA exporta PLH y TLOD. Nota de pruebas: en este contenedor (sin GPU) el navegador va tan lento que los personajes de Blender tardan ~140 s de reloj de página en estar listos y las altas y las copas aún más; una prueba que mire BP, BPH o PLH tiene que esperar varios minutos.
- v272 Revisión del terreno de los 186 mapas con el relieve real y los ríos nuevos (herramientas/pruebas/terreno.js): Atenas, 99 de 100 sin avisos; Roma, 84 de 86. Quedan solo la ciudad de Atenas (los acantilados de la Acrópolis, «salto», y desfases de 1-5 m por la resolución de la malla en las laderas), la ciudad de Roma (desfases de hasta 5 m, igual) y Henna (sus acantilados reales). Traducidos además los menús de comercio y de los espíritus. Cuidado al probar: dos navegadores a la vez agotan la memoria del contenedor (se cae uno).
- v273 Fase B, arquitectura: columnas de detalle. herramientas/blender/arquitectura.py hace las K_* con las mismas medidas y origen que las C_* de atenas_modelos.glb: K_doric_shaft (éntasis, 20 estrías de arista viva, tres ranuras del hypotrachelion; 4.400 triángulos), K_doric_echinus (tres anuli y equino; 4.300), K_ionic_base (basa ática: toro, escocia y toro con filetes; 5.200), K_ionic_shaft (24 estrías con filetes y apófige; 7.000), K_ionic_capital (equino con 24 ovas, pulvini con balteo, volutas en espiral logarítmica con ojo en las dos caras, ábaco; 9.000), K_corinthian_capital (kálathos, dos filas de 8 hojas de acanto, caulículos con volutas de esquina y hélices, ábaco de lados cóncavos con florón; 17.700). → modelos/arquitectura.glb y _juego.glb → #glbar (data-lazy). Ojo al escribir mallas a mano (Mesh.grid): los anillos que giran de +x a +z alrededor de +y necesitan flip para mirar hacia fuera. herramientas/blender/visor_arquitectura.html compara una columna vieja y una nueva (?orden=dorico|jonico|corintio&cam=lejos|capitel|bajo|basa). 182: chunked envuelto registra en TLOD.sets las zonas de esas piezas (S.arch, con su radio ARCH.R = 40 m y su tope ARCH.max: 160 fustes dóricos, 120 jónicos, 60 capiteles jónicos, 40 corintios; en táctil 24 m y un tercio; nada en modo ligero) y tlodTick usa radio y tope por conjunto; archLoad trae #glbar la primera vez. Roma: RHILLS con las alturas antiguas (comentario con las cotas): Quirinal 38→47, Viminal 34→44, Esquilino 34→42, con más ladera (0,66-0,68). Quedan 2.825 edificios en Roma (antes 2.901: menos casas en las laderas más empinadas); huella de Roma actualizada; terreno.js de Roma igual que antes (ningún salto nuevo). 113: el guardián del templo (tpSpawn) ya no cae dentro de una casa (tpFree: findFree más la planta de las casas; antes, en Cesarea de Mauritania). Traducidos los destinos de Grecia y del mar (nombres, descripciones y viajes) y estelas de Larisa, Pela, Dodona, Calidón, Egio, Itome, Calcis, Regium y Cnosos.
- v274 Personajes: ojos y ropa. Ojos bizcos por dos causas: (1) personajes.py eye_mesh centraba la pupila (UV frontal) en el centro del globo, que está unos 5 mm hacia la nariz del punto que asoma por la abertura; ahora en c+d·r; (2) 186 fvGeo deformaba los globos oculares punto a punto con el campo de la cara, y al estrecharla el iris se iba hacia la nariz más que el resto del ojo; ahora cada globo se mueve entero con el desplazamiento de su centro. Ropa: hide_covered del cuerpo mira hasta 12 cm (antes 5: la toga, el manto y las mangas holgadas quedan más lejos y la piel de debajo asomaba al moverse). drape_end(…, snug=[body]+pieces): la línea central de los extremos del manto (himation, toga, palla) se acerca a 2,5 cm de la ropa de debajo donde quedaba a más de 3 y se suaviza (antes colgaban a 5-10 cm y hacían un arco sobre el hombro). visor.html: cam=carafrente.
- v275 (P1) Instalable y sin conexión. fuente/pwa: sw.js (service worker: datos/*?v= y three.js primero de la caché, porque la huella del archivo cambia con su contenido; la página, version.json, manifiesto e iconos primero de la red; al arrancar, la página manda la lista de todos sus data-src, juego.js y su propia dirección, y el service worker guarda en segundo plano lo que falte y borra los datos de versiones viejas), manifest.webmanifest e iconos (Ν negra sobre disco de terracota). El cargador lo registra solo por https o localhost, fuera de marcos (no en Claude) y no con #debug salvo ?sw=1. construir.py copia fuente/pwa/* junto a atenas.html (en .gitignore); pages.yml los copia a _site. Probado: primera visita con red guarda 23 archivos de datos; sin red, el juego arranca.
- v276 (P2) Calidad automática: 189_calidad_automatica.js. Cada 4 s de juego (imágenes de hasta 5 s cuentan: en un ordenador muy lento también hay que medir) mide la fluidez; por debajo de 30 imágenes/s baja el pixel ratio un 15 % (hasta 0,6) y, después, un escalón de detalle AQ.lvl 2→1→0 (aqApply: BP.K y BP.VR, BPH.N, NPB.K, ARCH.R, TLOD.R y TLOD.max; en 0, sin sombras); por encima de 55 dos veces seguidas, al revés (primero el detalle, luego la resolución hasta la inicial). Sustituye al encendido de golpe del modo ligero (FPSW); el modo ligero puesto por el sistema viejo (liteAuto) se quita para que lo lleve este; el manual se respeta. Opción en Accesibilidad para desactivarlo (ACC.noAuto). accApply envuelto para no pisar la resolución. QA exporta AQ (AQ.step para probar la lógica: en este contenedor cada imagen tarda unos 15 s).
- v277 (P3) Menos que descargar antes de jugar. Medido: de los 8,1 MB de juego.js, la tabla de traducciones (catalán e inglés) ocupaba 2,4 MB y los módulos de Roma solo ~0,8 MB, muy entrelazados con el resto (envolturas, constantes compartidas en el mismo ámbito): partir por época ahorraba poco y con riesgo. Así que construir.py saca la tabla a datos/i18n_ca.txt y datos/i18n_en.txt (1,2 MB cada uno, con huella propia) y en juego.js deja const I18N=window.__I18N||{tr:{},html:{}}; el cargador lee el idioma (?lang= o localStorage mundo-clasico-lang, como 000_inicio.js) y trae solo ese archivo, a la vez que el código, antes de ejecutarlo; en castellano, ninguno. juego.js: 8,1 → 5,9 MB. Nóstos.html sigue con todo dentro. El service worker guarda también los dos archivos de idioma.
- v278 (P4) Entonces y ahora: 190_entonces_y_ahora.js. HOY = {id de estela: {h: cómo está hoy, r: qué es reconstrucción en el juego, f: fuente}} para unos 40 monumentos y yacimientos (Partenón, Atenea Pártenos, Erecteion, Propileos, Hefestión, Pnyx, teatro de Dioniso, Cerámico; Cnosos, Delfos, Olimpia, Micenas, Corinto, Delos, Éfeso, Mileto, Sardes; en Roma, Coliseo, Panteón (el de hoy es de Adriano), Curia, Vesta, Saturno, Palatino, Circo, Ara Pacis, reloj de Augusto, Mausoleo, Marcelo, termas de Tito, foro de Augusto, isla Tiberina, acueducto Claudio; Pompeya, Pont du Gard, Mérida, Tarraco, Cartago). readSign envuelto: botón «Cómo está hoy» y «Volver a la estela». Ampliar: añadir entradas a HOY con el id de la estela.
- v279 (P5) Lectura fácil: 191_lectura_facil.js + fuente/lectura_facil.json ({texto original: versión sencilla}; frases cortas, una idea por frase, palabras corrientes, términos explicados). De momento los 123 textos largos (más de 140 caracteres) de STORY_ATENAS y STORY_ROMA. construir.py lo incrusta como #lfdata (data-lazy: datos/lfdata.txt solo se descarga si ACC.lf). Un MutationObserver sobre #dBody cambia cada <p> cuyo texto (espacios normalizados) coincide con un original; compara el párrafo entero porque el glosario parte el texto en trozos. Solo en castellano. Opción en Accesibilidad. Para ampliar: añadir parejas al JSON (sirve para cualquier diálogo, no solo la historia).
- v280 (P6, en curso) Registro de textos sin traducir: con #debug y ?registro=1, _t()/_tt() apuntan en window.__tmiss los textos pedidos sin traducción (si window.__trecOn). El recorrido automático en el navegador sin tarjeta gráfica no termina en 28 min (~15 s por imagen): queda pendiente hacerlo con otro método (lista estática de los textos de la primera hora).
- v281 (P9) Talleres de fuentes: 192_talleres_de_fuentes.js. TALLERES = {id de estela: {t, a, b (fuentes resumidas con nuestras palabras, con su referencia y anacronismo señalado si son posteriores), q (2 preguntas), r (conclusión)}}: tiranicidas, soros, colono_leon (Atenas); ro_coliseo, ro_palatino, pompeya (Roma). Botón «Comparar fuentes» en readSign; state.talleres {a, ok, c (conclusión libre), d}; +2 la primera vez con todo bien; sale en dzReport (informe docente) y en fxCuadTxt (cuaderno de viaje).
- v281 (P7) Entablamentos de detalle: 193_entablamentos_de_detalle.js envuelve entablature(): guarda cada llamada y, en finishColumns/colsTick, añade con chunked() (far 500, sin sombras) ténia, régulas, 6 gotas, triglifos en relieve (en el sitio exacto de los de friezeTex: 4 por repetición) y mútulos (dórico); fascias y remate del arquitrabe, y dentículos en Roma (jónico). ENTD.n cuenta las piezas.
- v281 (P8) Procesiones: 194_procesiones.js. Panateneas (Vía Panatenaica de ROADS + Propileos + Partenón) y Juegos Romanos (pompa circensis: Capitolio, Foro, Vico Tusco, Velabro, Circo Máximo con ROMA.circus.cr). Grupos en el orden de las fuentes (procGroups); el avance depende de clock.h entre h0+0,25 y h1-0,75 (quien llega tarde la encuentra donde toca); al final la fila se apretuja. Barco del peplo con vela (señalado como probable pero no seguro en 386), andas con imágenes de dioses dorados. Aviso con el orden al acercarse.
- v281 (P10) Atenas romana del 80: 195_atenas_romana.js sustituye SIMPLE_RO.athenae.extra: Erecteion, letras de Nerón en el Partenón (IG II² 3277), mercado de César y Augusto con la puerta de Atenea Arquegétide (IG II² 3175), Torre de los Vientos (atrTower), Odeón de Agripa, templo de Ares trasladado, Olimpieion a medio hacer (atrOlympieion: columnas corintias en pie al este, tambores en el resto). Nada posterior al 80.
- v282 Caras nuevas (personajes.py): la cabeza esculpida con fórmulas se sustituye por la malla base de MakeHuman (CC0) con sus deformaciones de sexo, edad y origen (herramientas/blender/makehuman/cabeza_mh.npz, generado por makehuman_extraer.py desde base.obj de GitHub y targets.npz del paquete de PyPI makehuman 1.3.2; ver makehuman/LEEME.md). mh_head(): mezcla por tipo (MHKIND: fracción de «viejo» y rasgos sueltos), escala por la longitud de la cabeza (0,196 m hombres, 0,188 mujeres), ojos en EYE_Z sobre HC; ojos = globos de MakeHuman (nombre *_ojos, como antes); orejas de la malla (ya no ear_mesh). EYE_A/W/H y LM['mouth'] (interior de la boca) se miden en la malla para pintar cejas, párpados y labios; head_point_mh() hace que el borde del pelo y de la barba siga la superficie real. La barba deja libre la boca (óvalo); el pelo se afina hasta la piel en el borde; cinta y pilos ovalados y ajustados a la cabeza; carrilleras de la galea pegadas a las mejillas. Antes/después: herramientas/blender/caras_makehuman_antes_despues.png.
- v283 Arreglos tras probar la v282: (1) 196_multitudes_con_modelos.js: las multitudes de fiestas y sucesos (EVC.g) y las procesiones (PROC.ms) también pasan a los modelos de Blender (bpConv, desde bpSwap cada 4 s; BP.MAXT +120; quien lleva bastón ya no queda fuera; la lista se limpia de los que ya no están en la escena). (2) 197_estatuas_a_la_vista.js: «mirar con atención» reconoce estatuas: las de culto (tpStatue) dicen de qué dios son con la ficha del templo y su fuente; las demás (STB), su material con una nota (mármol pintado, bronce, dorada). (3) Presentación: chooseMode espera dos fotogramas antes de bootWorld para que la animación del texto llegue al compositor (con los datos ya en la caché del modo sin conexión, la construcción empezaba en el acto y el texto se quedaba quieto). (4) Las 6 estelas de athensDecor (Tiranicidas, Conón y Evágoras, fuente, calles, mercado, hermas) no se creaban porque llegaban después del paso PLACES; y un comentario se tragaba el pedestal de los Tiranicidas.
- v284 Animales con esqueleto de Quaternius («Ultimate Animated Animals», CC0; copia en github.com/Tekh-ops/Ultimate-Animated-Animals-July-2021, License.txt). herramientas/blender/animales_quaternius.py convierte caballo, burro, vaca, toro, ciervo, ciervo macho, lobo, zorro y perro (el husky, como perro genérico) a modelos/animales_q(_juego).glb: tamaño real, solo Walk/Gallop/Idle/Eating (sin alpaca ni shiba, que no son del Mediterráneo antiguo). construir lo incrusta como #glbqa (se trae en segundo plano). 198_animales_con_esqueleto.js: los grupos que crean animalGLB, makeBeast y animal() se apuntan (QA.hosts); los QA.N más cercanos a menos de QA.R cambian sus piezas por el modelo con esqueleto (bpClone, material Lambert, frustumCulled=false porque la caja no sigue a los huesos) y la animación sale de la velocidad del grupo (quieto, paso, galope; a veces pace). Ovejas, cabras, cerdos, gallinas y demás siguen con los de animales.blend (no hay pack CC0 equivalente accesible).
- v285 Razas de perro antiguas. No hay un pack CC0 de razas accesible (búsqueda en GitHub: nada con licencia clara; Poly Pizza, Sketchfab, Kenney y Quaternius no son accesibles desde el entorno). animales_quaternius.py (BREEDS) saca del perro de Quaternius el moloso (macizo, cabeza ancha, hocico corto, oscuro), el laconio (fino, pecho hondo, hocico largo, leonado), el cretense (mediano, rojizo), el umbro (orejas grandes, pardo y negro) y el maltés/meliteo (pequeño, blanco, con pelo): la malla se deforma por zonas según el hueso dominante y se repinta; los huesos no cambian. El perro genérico pasa a leonado. En el juego (198) las razas usan las animaciones del perro: GLTFLoader renombra los huesos repetidos (Body_8, Body_5…) y qaLoad reescribe las pistas de cada clip al hueso de la raza con el mismo nombre de base (sin eso, la raza quedaba en reposo y salía enorme).
- v286 La moneda en pantalla: 199_moneda_en_pantalla.js. Cuando #stats se esconde (clase hid), arriba a la izquierda queda #coinHud con la moneda del modo en SVG (Atenas: óbolo de plata con la lechuza, olivo y ΑΘΕ; Roma: sestercio de oricalco con cabeza laureada y S C) y la cantidad; da un saltito al ganar dinero; al pulsarla, hudPeek. Se actualiza con updateStats, con un MutationObserver sobre la clase de #stats y cada 0,8 s.
- v287 El mensajero: 200_el_mensajero.js. Los avisos (toast) ya no se amontonan a la derecha: se guardan (MSG.list, hasta 60) y abajo a la derecha hay un caduceo (#msgBtn) con un número rojo que parpadea y un halo. Al pulsarlo, o con la tecla del punto [.] (todas las letras estaban ocupadas; H llama al caballo), salen en el centro (#msgBox) los nuevos (o los últimos 6); se cierran con «Entendido», Esc, Intro, [.] o pulsando fuera. Los que llevan a una entrada del Diario o del Códice (toastTarget) se pueden pulsar. Lo que es respuesta inmediata a lo que acaba de hacer el alumno (menos de 1,5 s desde su último clic o tecla) sigue saliendo como antes. Se puede volver al sistema antiguo desde el propio panel o en Menú › Accesibilidad (localStorage nostos-avisos-antes).
- v288 Personaje nuevo «tunicado» (personajes.py): el romano de a pie, con túnica de lana sin teñir hasta la rodilla, cinturón y mangas cortas, afeitado y con el pelo corto (moda del 80 d.C.). construir lo incluye (PJ) y se carga en el modo Roma (BP_MODE.roma). 196: en Roma, los hombres de túnica corta sin toga ni armadura pasan a «tunicado» (antes no tenían modelo y se quedaban con la figura antigua); y la gente de los puestos de oficios (OFIC, 057: bataneros de la fullonica, herreros…) también cambia al modelo de Blender; los bataneros pisan con el ciclo de andar.
- v289 (1) El objeto elegido en la barra, en la mano: 201_objeto_en_la_mano.js (como la antorcha, desde updateTorch): tablilla de cera con punzón, bolsa de cuero, odre, estrígilo con aríbalo, rollo (periplo/itinerario) y amuleto (Lar de bronce; espino o laminilla órfica); en primera persona abajo a la derecha, en tercera en la mano derecha. Caballo y alas, nada. (2) 196: bpConv(g,force): los de oficios, fiestas y procesiones a menos de 150 m entran aunque BP.list haya llegado a BP.MAXT (en el móvil el tope es menor y los transeúntes lo llenaban: los bataneros seguían con la figura antigua).
- v290 Nadie dentro de la cámara (196, camHideTick): una persona (BP.list, NPB.vis) a menos de 0,5 m de la cámara deja de dibujarse (sus mallas, guardando su visibilidad) hasta que se aparta a más de 0,7 m. Antes, el plano cercano de la cámara la cortaba: se veía el interior de la cabeza (como una cara doble) y la ropa en tiras (captura del usuario en el Foro). Comprobado: ni la versión alta (BPH) ni las multitudes producen cabezas duplicadas (búsqueda de cabezas visibles a menos de 0,3 m entre sí: ninguna).
- v291 Figurillas votivas (202): 18 por modo, tres por dios (Hermes/Mercurio, Atenea/Minerva, Poseidón/Neptuno, Deméter/Ceres, Apolo, Hefesto/Vulcano), colocadas junto a estelas de PLACES cuyo nombre encaja con el dios (regex por dios, reparto determinista, findFree). Se recogen al pasar a 1,6 m (state.fg.got). Las tres de un dios dan su favor: v2Spd ×1,1; +1 moneda por lección nueva; fareOf a la mitad; newDay +2 monedas; +1 por estela nueva (readSign); antorcha ×1,6 e intensidad y alcance 52. Títulos a 6/12/18. Panel en Menú › Aprender (gmRight) con pistas de dónde están las que faltan. Probado en Atenas (recoger las tres de Hermes, favor y panel) y reparto en Roma.
- v292 Arbustos de detalle (203): los arbustos de cerca son ahora modelos con ramas y hojas generados con EZ-Tree (MIT, GitHub dgreenheck/ez-tree) en herramientas/plantas_eztree → modelos/arbustos.glb → datos/glbab.txt (en segundo plano). Cinco especies (lentisco, mirto, adelfa, coscoja y retama, con sus nombres de Teofrasto), dos variantes cada una, 600-4.000 triángulos; atlas de hojas pintado en canvas (hojas.js, copiado en 203). Se cambian las matas cercanas del matorral bajo (GD.tf, a 26 m; 16 en móvil) tras cada gdTick y las matas al pie de los árboles (T_bush, a 55 m; 30 en móvil). La especie depende del sitio: adelfas junto al agua; más coscoja y retama en el Ática seca. Cuidado: three r128 no deshace la normalización en getX, y vegPrep reescribe las normales: se pasan a decimales antes. La textura va sin sRGB (la salida del juego es lineal). Probado en Atenas (matorral) y en Roma (T_bush, 10 de 10 cambiadas).
- v293 Animales de espaldas: (1) el burro de la muela de la panadería (057, anim girar) se giraba media vuelta de más (los animales tienen la cabeza hacia +Z como las personas); (2) red de seguridad en 198: si un animal con esqueleto avanza hacia donde tiene la cola más de 0,5 s, el modelo se da la vuelta (H.flips); se salta con H.rev (retroceder a propósito, para el caduceo), y entonces el paso se reproduce al revés. Comprobado: el burro de la muela queda de cara a la tangente (1,0). Ojo en las pruebas sin pantalla: cada fotograma tarda ~15 s, no se puede medir la dirección con dos muestras separadas.
- v294 Ropa que se atraviesa (personajes.py): (1) los extremos de los mantos (himation, toga, palla) copian los pesos de la prenda que tapan (weights_from, a menos de 11 cm, transición hasta 22) y, por debajo de la cintura, el reparto de la falda; (2) la ropa larga ya no se mueve con manos, antebrazos, espinillas ni pies (strip_limbs; la mano cuelga a la altura de la cadera y arrastraba trozos de toga); (3) quitón/túnica/estola bajo el manto siguen al manto; (4) el cinturón sigue a la túnica; (5) extremos 4 cm separados. Arreglado además un error mío intermedio: un bucle insertado entre el if y el elif dejaba las faldas sin skirt_weights. Diagnóstico: NOSTOS_ROPA=1 [NOSTOS_VER=dir para renders, NOSTOS_SIN=1 versión anterior, NOSTOS_PESOS=prenda]. Antes → ahora (% de vértices tapados que asoman, peor fotograma al andar): himation 17→1,6 y 27→2,1; toga 15→0,7; palla 18→0; exomis 13→4; túnica del tunicado 10→2,6; hoplita y legionario sin cambios.
- v295 Puertas con aura a interiores (204): azul claro en Atenas, naranja en Roma; se cruzan andando (en el vano y hacia dentro) o con E; fundido; cada interior es un mapa aparte construido la primera vez (ISLANDS[0], z+14000+k·700, Y 2400) con su puerta de salida. Atenas: 2 casas ricas (patio con Zeus Herkeios, andrón, telar, pozo), 1 humilde (Lisias I 9-10), taller de alfarero, cueva de Pan, santuario de las Semnai (cerrado sin state.caduceo). Roma: 3 ínsulas (taberna, escalera de 24 peldaños, cenáculo en el 3er piso a un lado, para que floorAt no levante la planta baja), domus con peristilo (Vetios), Lupercal, mundus (cerrado). Herma junto a las puertas atenienses. Cartel de zona propio (checkZone), sin lluvia dentro. Gente de dentro con modelos de Blender (bpConv cuando hay plantillas). v296 Modelos: niños y jóvenes (escala 0,6-0,95) con modelo de adulto escalado; el guía también (bpGuide); jóvenes sin barba (malla oculta y textura de la cara repintada, bpBeardless). Barba pintada y con volumen ya no baja por el cuello (manchaba el pecho del obrero); cinturón 96×4 y exomis algo más separado; piel bajo ropa ajustada se borra solo a 5 cm; exomis menos simplificado en la versión ligera.
- v297 Hermes/Mercurio (205): figura divina junto a las Hermas del ágora (Roma: junto al Circo, templo de Mercurio). Diez encargos encadenados (state.hermes.m): heraldo (contrarreloj a la Pnyx/Curia), hermaia (3 puertas de la ciudad), vacas de Apolo (4 vacas que siguen andando hacia atrás, qa.rev; pastor que patrulla: a <9 m vuelven), lira (3 objetos), balanza (óbolos / onzas), intérprete (5 palabras, 4 aciertos), Argos (ritmo, overlay #hmRh; Argileto en Roma), psicopompo (escolta de un alma hasta el Cerámico / vía Apia), atleta (5 anillos, 75 s), acertijos (3 lugares). Columnas de luz y la brújula (guideTarget). Al final, state.caduceo: objeto «caduceo» en la barra (HB_ITEMS), modelo en la mano (heldModel) y en Hermes; abre las puertas cerradas (204); empuñado (R), la fauna de delante retrocede de cara al jugador. Probado: diálogo, heraldo completo, vacas que siguen, balanza, lira, caduceo en la barra y puerta cerrada abierta.
- Hecho (v217): revisión lámina a lámina de la *Forma Urbis* (ver arriba). Queda, si se quiere, afinar calle por calle en las láminas que faltaron por la descarga (11, 12, 18, 25, 32, 37-39, 43-46: periferia). (los grandes edificios ya están repasados, v214).

### Novedades de la versión 116: iluminación realzada (opcional) y vuelo sobre el Tíber

- **Vuelo sobre el río** (el temblor del vídeo del Emporio):
  - Volando bajo sobre el Tíber se aplicaba la regla «el Tíber no se cruza a pie» (`tryMove`, `hN<-1.2`). `flyMove` quedaba bloqueado y deslizaba alternando ejes, y la cámara temblaba. Ahora la regla no se aplica con `FLY.on`.
  - Volando, los pies no bajan de `riverWater+0.4`: se roza el agua sin hundirse.
- **Iluminación realzada** (menú → «Iluminación: normal/realzada»; módulo «ILUMINACIÓN REALZADA», `GFX`):
  - Al activarla carga desde jsDelivr (three@0.128.0/examples/js) `EffectComposer`, `RenderPass`, `ShaderPass` y `UnrealBloomPass`.
  - Cadena de efectos: bloom; un pase de color según la hora (`gfxTick`: dorado al alba y al atardecer, azulado de noche, saturación); viñeta. Usa un render target multisample si hay WebGL2.
  - El bucle de dibujo y `phShot` usan `gfxRender()` cuando está activa.
  - Se recuerda en `localStorage` (`nostos-gfx`). Está pensada para ordenadores potentes.
- `page.js` (pruebas) sirve los `examples/js` de three desde `node_modules`.

### Novedades de la versión 115: anfiteatro por dentro, modo foto y arreglos (móvil, Celio, alas)

- **Diálogos cortados en el móvil:** el glosario (`glossScan`) sustituía nodos de texto mientras el efecto de máquina de escribir (`TW`) los iba rellenando, y lo visible se quedaba congelado a medias.
  - Ahora `glossScan` no actúa mientras `TW.on`, y se lanza al terminar la escritura (`twTick`, `twFinish`).
  - El botón 👁 se oculta cuando hay un diálogo abierto.
  - `vmS` siempre muestra el diálogo, porque antes, llamado después de `closeDialog`, quedaba oculto.
- **Anfiteatro Flavio** (módulo «EL ANFITEATRO FLAVIO POR DENTRO», `romaColosseum` envuelto con `colPlus`; `colSetup` en la cadena de setups):
  - Muro interior y gradas por encima de los túneles de los ejes, más el muro a los lados de los túneles. Antes, por los arcos se veía la parte de atrás de las gradas.
  - Techos de los deambulatorios a 10,3, 22,1 y 33,9 m, y cubierta a 46 m.
  - Vomitoria (bocas oscuras) en tres menianos.
  - Cuatro entradas del público (`col:entrada`, arcos IX, XXIV, LIII y LXVII) con su tésera: ARCVS, CVNEVS, GRADVS y LOCVS.
  - El asiento se decide según quién eres (`colSeat`): mujeres arriba, en las gradas de madera (Augusto); ciudadanos varones en el segundo meniano; peregrinos y plebe en la parte alta.
  - Deambulatorio y vomitorio narrados; el asiento es una plataforma con bordes; se sale con `col:salir`.
- **Modo foto** (P o F2, o el menú; prefijo `ph`):
  - Oculta la interfaz; zoom con la rueda, +/− o botones (`PH.z` se aplica en el cálculo del campo de visión de `gfCam`).
  - Pie de foto opcional con época, lugar, coordenadas, día y hora (útil para informes de errores).
  - Vista previa; se guarda con la capacidad `downloads` del visor y, si no está, con un enlace.
- **Celio:** el anillo de travertino alrededor del anfiteatro tenía solo dos filas a 18 m. En la cuesta flotaba sobre el terreno; ahora tiene 7 filas de 3 m y 240 segmentos.
- **Alas de Ícaro:** volar (y navegar) ya no suma distancia para la Areté de «correr», y ponerse las alas ya no da +2 Areté (sigue dando Kléos).
- Pendiente: el «temblor» del río en el Emporio no se reproduce quieto ni empujando contra la orilla. Los fotogramas del vídeo muestran movimiento de cámara y centelleo de la hierba, no del agua.

### Novedades de la versión 114: mirar con atención (θεωρία / animadversio) y el entierro de Miseno

- **Modo atención** (módulo «MIRAR CON ATENCIÓN», prefijo `at`):
  - Mientras se mantiene **Q** (en pantallas táctiles, el botón 👁 `#atBtn`), aparece una mira con el nombre de lo que tienes delante (`atPick`): personajes, dioses, objetos `egx` (`egxObj` está envuelto para guardar el subtítulo), fauna, transeúntes, el caballo y los lugares de `PLACES`.
  - Con **E** sale una ficha breve (`atCardShow`). Un listener en fase de captura corta la interacción normal mientras el modo está activo.
  - Al soltar Q, o al perder el foco, el modo se apaga.
  - En móvil, la ficha sale sola tras 0,8 s mirando lo mismo.
  - Cada 15 cosas distintas miradas: +1 Sophía (`state.atSeen`).
- **Roma: el entierro de Miseno** (*Eneida* VI 149-235): `infBuild` e `infAct` están envueltos.
  - El cuerpo de Miseno (`fi:miseno`) está en la entrada del bosque. Caronte no deja cruzar sin haberlo enterrado (`finz().misen`).
  - Los ritos: pira, palomas que guían a la rama de oro, cenizas, urna, purificación y túmulo. Si se vio el funeral de la Vía Apia, se recuerda.
  - Al cruzar aparece Palinuro (`f.palin`).
- Prueba en `scratchpad/tools/t_at.js`.

### Novedades de la versión 113: el Hades griego (la bajada órfica, en Atenas)

Módulo «EL HADES GRIEGO» (prefijo `hd:`, estado en `state.hades`: `st` para la estación, `lam` para la laminilla, `done`). Repite la idea de los Infiernos romanos de la Eneida —un camino largo de estaciones— en una zona propia (`HD`: X 9500, Z 12000, Y 4200; `hdBuild`) para no chocar con el Telesterion.
- **Requisitos:**
  - la iniciación órfica (`state.fest.orficos`);
  - la laminilla de oro, que da Arcesilao (`hdOpts`): sus instrucciones resumen las de las laminillas, como la de Hiponio, de hacia el 400;
  - Eusébeia 8.
- **Entrada:** el oráculo de los muertos junto al Aqueronte (`hd:entrada`), colocado en el destino de Dodona (Epiro). Incluye la consulta de Periandro según Heródoto.
- **Estaciones:**
  - la fosa de Odiseo (*Odisea* XI);
  - Caronte, que cobra un óbolo (enlaza con el funeral del Cerámico si se hizo);
  - Cerbero y la torta de miel (Aristófanes, *Lisístrata*);
  - los tres jueces del *Gorgias*, con una pregunta;
  - el Tártaro: Sísifo, Tántalo, Ticio y las Danaides;
  - la fuente del ciprés blanco: si bebes, olvidas y vuelves a los jueces;
  - el lago de Mnemósine, con la fórmula de las laminillas;
  - Hades y Perséfone (enlaza con Eleusis);
  - la sombra de Aquiles;
  - la llanura del Olvido y la elección de vidas del mito de Er (enlaza con la Academia).
- **Recompensa:** la primera vez, +5 Eusébeia, +2 Sophía, +2 Kléos y 10 óbolos. Una tarjeta final explica en qué se diferencia del Averno romano.
- `regionName` envuelto: «El Hades» y «Los Campos Elíseos».
- Prueba en `scratchpad/tools/t_hd.js`.

### Novedades de la versión 112: el camino del forastero a la ciudadanía (10 pasos en cada modo)

Módulo «EL CAMINO DEL FORASTERO» (prefijo `cv`). Une lo que ya existía (prostátes, metoíkion, énktesis por decreto, ciudadanía por el emperador o por Malaca, hospitalidad) y añade los pasos que faltaban. Cada modo guarda su partida, así que `fxz().ciu` es la ciudadanía ateniense en Atenas y la romana en Roma.
- **Diario, pestaña «Forastero»:** nueva entrada «Tu camino a la ciudadanía», con los 10 pasos marcados (`cvSteps`, `cvPanel`). `fxJournal` está envuelto.
- **Atenas:**
  - **Metoíkion cada año** (`cvTick`): aviso al empezar el año. Ocho días después llega la denuncia ante el polemarco (`f.mkLate`) y hay que pagar el doble al demarco.
  - **Servicios a la ciudad** (`cvServ`), hacen falta 3:
    - la eisphorá (30 óbolos, con el demarco);
    - la flota (con Ifícrates);
    - las Panateneas como portador de bandejas (se toma de `vmz().once.pan`);
    - una donación (queda como opción para más adelante).
  - **Isotéleia:** el paisano la gestiona con 3 servicios y Kléos 5.
  - **Petición de ciudadanía** (`cvPetA`): pide énktesis, isotéleia, Kléos 8, Lógos 6 y un amigo con «Confianza». Primera votación a mano alzada; segunda con 6.000 votos secretos (al azar, ayuda el Kléos). Luego, el juicio por ilegalidad (`cvJuicio`, tres preguntas más un plus de Lógos).
  - Si gana: demo de Mélite, tribu Cecrópide y fratría. Puede hablar en la Pnyx y desfila como ciudadano en las Panateneas (`vmPanRole` ya miraba `state.fx.ciu`).
  - **Personaje femenino:** termina en «benefactora» (`f.hon`, decreto con corona de olivo), porque las mujeres no tenían derechos políticos.
  - **Asamblea de la progresión** (`progAct` envuelto): si no eres ciudadano, en lugar de hablar escribes el discurso para un amigo, como Lisias.
- **Roma:**
  - **Veterano** Tiberio Claudio Dases (`cv:vet`, en `ro_paz`), con su diploma militar.
  - **Vía del trigo** (`cvAnona`, botón añadido a `vmFrum`): solo para latinos (origen Malaca) con barco propio. Seis viajes, uno por mes del juego. El hombre obtiene la ciudadanía (`f.via='anona'`); la mujer, el privilegio de las madres de cuatro hijos (`f.liber`), según Suetonio.
  - **Malaca:** la magistratura ya no se ofrece a personajes femeninos; hay una explicación en su lugar.
  - `f.via` registra la vía: `municipio`, `emperador` o `anona`.
- Comprobado: la casa en Atenas ya exigía énktesis por decreto, y la granja ya era un arriendo a nombre del sobrino de Lamprias. No hacía falta tocarlas.
- Prueba en `scratchpad/tools/t_cv.js`.

### Novedades de la versión 111: canteras (cómo se sacaba la piedra) y pigmentos

Módulo «CANTERAS Y PIGMENTOS» (prefijo `qc:`, estado en `state.qc`).
- **La cantera** es una zona aparte (`QC`: X 9500, Z 9000, Y 4200), como el estadio o el Telesterion. Se construye la primera vez que se visita (`qcBuild`).
  - Tiene un suelo de 150 × 150 m con paredes, el frente de la cantera en cinco bancos, bloques a medio sacar, obreros y montañas alrededor.
  - `regionName` está envuelto para que la zona tenga nombre.
  - Se va con `qcGo` y se vuelve con `qcBack`, al punto de salida.
- **Atenas: el Pentélico.** Se llega con Mnesíteo, el transportista de mármol, en el Cerámico.
  - El frente, con los canales a pico siguiendo el lecho de la piedra.
  - Las cuñas de hierro: un minijuego en el que hay que golpearlas todas por igual. Pagan un jornal de una dracma, como en las cuentas del Erecteion, y +1 Areté una vez al día.
  - La rampa (*lithagogía*) con el trineo, frenado con cuerdas y postes.
  - El carro con yuntas de bueyes, como en las cuentas de Eleusis.
- **Roma: el travertino de Tíbur**, la piedra de la fachada del anfiteatro de Tito. Se llega con Félix, el marmolista del muelle de los mármoles, junto al Emporio; allí se habla de los mármoles de colores del imperio y de las marcas de cantera.
  - La grúa de rueda (Vitruvio; relieve de los Haterios, posterior).
  - La sierra que corta con agua y arena.
  - La barcaza por el Anio (Estrabón).
  - Una nota sobre la toba, el ladrillo y el polvo de Puteoli del hormigón.
- **Taller de pigmentos.** En Atenas lo lleva Calias, el que según Teofrasto sacó el cinabrio del mineral de Laurio hacia el 405. En Roma, Vestorino, en los talleres de cinabrio que Plinio sitúa entre los templos de Flora y Quirino.
  - Siete colores, cada uno con su origen: azul egipcio (y Vestorio en Puteoli, según Vitruvio), bermellón (de Sisapo, monopolio del Estado), ocres (los de Ceos), blanco de plomo, malaquita y azurita, negro de hollín y púrpura.
  - Ver los siete da +2 Sophía.
  - «Ayudar a pintar una estatua» explica los aglutinantes y la cera. Da +1 Kléos.
- Prueba en `scratchpad/tools/t_qc.js`.

### Novedades de la versión 110: funerales, medicina, Panateneas y reparto de trigo, infancia y juegos

Módulo «VIDA Y MUERTE» (prefijo `vm:`, `vmSetup`, `vmAct`; estado en `state.vm`: `d` para lo diario, `once` para lo que se hace una vez, `nuts` para las nueces). Las pantallas se arman con `vmS(glifo, nombre, subtítulo, html, botones)`.
- **Funerales** (+2 Eusébeia la primera vez):
  - Atenas (Arquipe, en el Cerámico): la prótesis, con el óbolo de Caronte y el lamento; el cortejo antes del alba (ley de Solón); la tumba, con libaciones, lécitos y la estela del apretón de manos; las comidas del tercer y noveno día y las Genesias.
  - Roma (Quinto Vibio, en la Vía Apia): la pompa con las máscaras de cera de los antepasados; la *laudatio* en los Rostra (Polibio); la pira fuera de la ciudad (las Doce Tablas), el hueso cortado y el banquete del noveno día; el colegio funerario y el columbario de los pobres; las Parentalia y las Lemuria.
- **Medicina:**
  - Médico (Eurífon, de Cos, en Atenas; Hermógenes, griego, en la Subura). Hay un caso al día:
    - fiebre terciana junto a las marismas;
    - tos de herrero;
    - fractura de una niña.
  - En cada caso se pregunta primero y luego se elige tratamiento. Acertar da +1 Sophía al día. Hay una opción con el juramento hipocrático, y en Roma salen Catón, Plinio y el instrumental de la Casa del Cirujano de Pompeya.
  - Incubación (Asklepieion de Atenas, fundado en el 420/19, con Sófocles y el gallo de Sócrates; isla Tiberina en Roma, con el decreto de Claudio sobre los esclavos abandonados): solo de noche, con un sueño al azar y un exvoto de barro. +2 Eusébeia la primera vez.
- **Grandes Panateneas** (Atenas; Licurgo, en el Pompeion):
  - El verano del 386 es el tercer año de la 98.ª Olimpiada, así que tocan las Grandes. Se celebran en Hecatombeón (`calNow().mo===6`).
  - Si aún no es Hecatombeón, se puede esperar: `state.day` avanza los días que faltan (`vmPanDaysTo`).
  - El papel en la procesión depende de si el personaje es hombre o mujer y de si tiene la ciudadanía ateniense (`state.fx.ciu`): canéfora, portadora de sombrilla, portador de ramos o portador de bandejas (meteco).
  - Después, la hecatombe y la carrera de antorchas desde el altar de Eros de la Academia. Ganar depende de la Areté y de cuidar la llama; el premio es un ánfora panatenaica (12 óbolos y +3 Kléos).
- **Reparto de trigo** (Roma; Cayo Atilio, en el Campo de Marte):
  - El ciudadano varón (`fxEsCiu`) recoge con su tessera 5 modios una vez al mes, y puede llevarlos a la panadería o venderlos.
  - Las mujeres y los no ciudadanos no tienen derecho (nota según Carcopino); en su lugar pueden descargar en el Emporio, una vez al día.
  - Explicación de la anona: Alejandría, Puteoli y el puerto de Claudio, las barcazas del Tíber, los horrea y la diosa Annona.
- **Infancia** (Nicarete en Atenas, Pomponia Rufa en Roma): la Anfidromía y el décimo día en Atenas; el *dies lustricus* y la bula en Roma; una nota sobre la exposición de recién nacidos. El regalo al bebé da +1 Eusébeia.
- **Juegos de niños** (junto al Ágora / junto al Circo):
  - Tabas en los dos modos: valores 1, 3, 4 y 6; la tirada de Venus y la del perro; se apuestan nueces.
  - El castillo de nueces en Roma.
  - Explicación del aro, la peonza, la ostrakinda y las muñecas.
- Prueba en `scratchpad/tools/t_vm.js`.

### Novedades de la versión 109: una sesión de la Academia en directo

Módulo «LA ACADEMIA EN DIRECTO» (prefijo `aca`, estado en `state.aca`), solo en Atenas. Se entra desde Platón con la opción «Asistir a una sesión de la Academia, en directo» (`acaOpts`, enganchada en `renderOpts`). Funciona de la hora 7 a la 17.
- **Escena** (`acaScene`): seis oyentes alrededor de Platón. Se retiran al terminar o al cerrar el diálogo; para eso `closeDialog` está envuelto.
- **Motor en directo** (`acaNext`):
  - Las frases se añaden a `#acaLog`, que no es hijo directo de `#dBody`. Así la máquina de escribir no reescribe toda la conversación.
  - Las intervenciones avanzan solas (1,8 s más 32 ms por carácter), con botones Seguir, Pausa y Salir.
  - Las preguntas de Platón detienen la sesión hasta que el jugador responde.
  - Las palabras griegas aprendidas aparecen en las frases de los personajes (`vocWalk` sobre cada línea).
- **Guion** (`acaScript`), con las ideas de los diálogos de Platón en texto propio del juego:
  - opinión verdadera y saber (el camino a Larisa y las estatuas de Dédalo);
  - el cuadrado doble del *Menón*, con figuras SVG (`acaFig`), y los inconmensurables de Teeteto;
  - aprender es recordar y la inmortalidad del alma;
  - lo Bello mismo y las Ideas (*Hipias mayor*), la imitación y Heráclito;
  - el anillo de Giges y el alma en tres partes (*República*);
  - el sol y el Bien.
- **Enlaces con lo que ha hecho el jugador** (`acaKnows`): solo aparecen si es verdad. Teeteto, Isócrates, ἀλήθεια, los sueños, Eleusis, los órficos, Dédalo, Cefisodoto, el teatro, las metamorfosis de Ovidio, la Pnix, Gorgias y la caverna.
- Si el personaje es femenino, una nota recuerda a Axiotea de Fliunte y Lastenia de Mantinea.
- **Mapa del conocimiento** (`acaMap`): un SVG con las Ideas en el centro y ocho nodos que se encienden según lo enlazado. Avisa de que el *Menón* y la *República* se escribirán después y de que la inscripción sobre la geometría es una leyenda tardía.
- **Recompensa:** la primera vez, +3 Sophía, +2 Lógos y +1 Kléos; después, +1 Sophía al día.
- **Arreglo de paso:** el glosario (`glossScan`) y el vocabulario (`vocWalk`) ya no tocan el texto que hay dentro de un `svg`. Metían un `span` HTML que hacía desaparecer etiquetas como «Retórica».
- Prueba en `scratchpad/tools/t_aca.js` y `t_acamap.js`.

### Novedades de la versión 108: el terreno lejano ya no asoma en la ciudad

- **Fallo que se veía:** en Roma, junto al templo de Saturno (entre el Foro y el Velabro), un terreno arenoso tapaba personas y objetos, y se atravesaba al andar.
- **Causa:** era la malla lejana del terreno (`buildTerrain(…,false)`). Sus triángulos miden más de 100 m, y dentro de la zona cercana solo se hundía 8 m. Donde una colina linda con una zona allanada (el Capitolio junto al Foro allanado, con `rawH` de 60 y suelo a 0,6), la superficie entre vértices quedaba por encima del suelo real.
- **Arreglo:** dentro de la zona cercana, cada vértice de la malla lejana baja ahora 3 m por debajo del punto más bajo de `displayH` en un entorno de ±1 celda, muestreado en 9 × 9 puntos. Así ningún triángulo puede asomar por encima del suelo. Se conserva el −40 del Pireo.
- **Comprobación** (`t_buried.js`, barrido cada 40 m dentro de la malla cercana):
  - Roma: 0 puntos por encima del suelo.
  - Atenas: quedan 39, todos en la columna del borde (x = −1400) y en colinas, con menos de 1 m de diferencia.

### Novedades de la versión 107: la jornada romana (a partir de Carcopino)

Fuente: J. Carcopino, *Daily Life in Ancient Rome*, el EPUB que se subió, en la traducción inglesa. Los textos del juego resumen sus ideas con palabras propias y no reproducen el libro. Carcopino describe sobre todo la Roma de Trajano (h. 100-120); aquí solo entra lo que ya valía en el 80, y se avisa de lo que es posterior: la barba de Adriano, la separación de horarios en las termas.

Módulo «LA JORNADA ROMANA», solo en Roma (prefijo `jr:`, `jrSetup`, `jrAct`, `jrTick`; marca diaria en `state.jr.d`):
- **Barbería** (Ciro, `jr:tonsor`, en la Subura):
  - afeitado con el maestro lento: perfecto, pero se va una hora;
  - afeitado rápido en la esquina: 45 % de corte, curado con telarañas en aceite y vinagre (Plinio);
  - rumores del 80: el Coliseo, el incendio, el Vesubio, Agrícola, Domiciano, Berenice;
  - la *depositio barbae*.
  - Si juegas con un personaje femenino, en lugar del afeitado está la *ornatrix*, con el peinado flavio de rizos en torre y el maquillaje (aviso sobre el albayalde).
- **Termas de Tito** (Fortunato, `jr:termas`): abren de día; la entrada cuesta un cuadrante. Se recorre el apodyterium (con el *capsarius* y el riesgo de robo), la palestra (trigon, aro, lucha), el sudatorio y el caldarium (con el estrígilo) y el tepidarium y el frigidarium. Da +1 Areté una vez al día y avanza el reloj una hora.
- **Cena de clientes** (Sexto Nevio, `jr:cena`): de la hora nona a la noche. Nomenclátor, triclinio, lecho bajo, gustatio y mulsum. Al anfitrión le sirven mejor comida que a ti (la queja de Marcial). Puedes callar, hacer una broma (con Lógos ≥ 4 sale bien: +2 Lógos) o quejarte. Al final, postres, ofrenda a los Lares y las sobras en la servilleta.
- **Micatio** (Gavio, `jr:micatio`, en el Pórtico de Octavia): apuesta de 2 sestercios, hasta 3 partidas al día. Eliges los dedos que sacas y el total que cantas; si aciertas tú y él no, ganas 4. Explica que los dados estaban prohibidos fuera de las Saturnales.
- **El reloj de Augusto** (`jr:reloj`, en `ro_obelisco`): calcula cuánto duran ese día las horas de día y de noche según el mes (`jrDayLen`) y explica cómo era un día normal.
- **`horaRomana`**: la noche ya no sale como «de noche», sino por vigilias (prima, secunda, tertia y quarta).
- **Sucesos de la calle** (`jrTick`): cada 2-4 minutos, si vas a pie a menos de 1.100 m de los Rostra, aparece un aviso.
  - De día: orinales que caen de las ventanas, pregoneros, literas, obras tras el incendio, mendigos, ínsulas que crujen, maestros gritando.
  - De noche: carros (desde César solo podían circular de noche), patrullas de *vigiles*, borrachos.
- **Ensayo en la biblioteca:** «Un día en Roma» (`JR_ESSAY`), con la fuente y el aviso sobre las fechas.
- Prueba en `scratchpad/tools/t_jr.js`.

### Novedades de la versión 106: maestros de griego y de latín; las palabras aprendidas aparecen en el original

Módulo «VOCABULARIO» (prefijo `voc`). Una sola lista, `VOCAB`, con 36 palabras frecuentes en los diálogos del juego. Cada palabra tiene sus formas en español (singular, plural y femenino), el griego ático con su transliteración, el latín y una nota de etimología para cada lengua.
- **Maestros** (`VOC_T`, objetos `vc:0-2`, `vocAct`): tres en cada modo, con tres lecciones de cuatro palabras cada uno. Cada lección se abre al terminar la anterior.
  - Atenas: Dionisio, *grammatistés* en el Ágora; Sosias, pedagogo tracio en el Liceo; Mírrine, panadera del Ágora.
  - Roma: Lucio Verecundo, *ludi magister* junto a la Basílica Emilia; Eutico, *paedagogus* griego junto al templo de Cástor; Cecilia, panadera de la Subura.
  - Cada maestro tiene una nota histórica: el alfabeto jónico desde el 403; la Paz del Rey del 386; el Vesubio y el incendio del 80; el Templo de la Paz.
- **Lección:** se ven las cuatro palabras con su etimología y luego hay cuatro preguntas. Cada palabra acertada queda aprendida (`state.voc.w`) y da 1 moneda. Terminar una lección da +1 Sophía y +1 Lógos (`state.voc.l`).
- **Sustitución en los diálogos** (`vocWalk`):
  - Se aplica sobre `#dBody` justo antes del efecto de máquina de escribir, porque `twStart` está envuelto: así el efecto ya escribe el texto sustituido.
  - Respeta mayúsculas, número y género.
  - Se salta los botones, las etiquetas `.label` y todo lo que esté dentro de `.novoc` (las lecciones).
  - «casa» no se cambia detrás de «se/te/me…» (se casa). «vino» solo se cambia detrás de un determinante (el vino, de vino), no cuando es el verbo (vino ayer).
  - Cada palabra cambiada es un `span.voc`: al pasar el ratón o tocarla se ve «transliteración · significado».
- **Ajuste en el menú:** el botón `voc` guarda la preferencia en `localStorage` con la clave `nostos-voc`.
  - En Atenas va pasando por alfabeto griego → transliteradas → no.
  - En Roma, por sí → no.
- **Vocabulario latino del documento «Vocabulario latín»:** es una lista escolar con las definiciones en catalán; aquí van traducidas al español (`VOC_LAT_N`, `VOC_LAT_P`, `VOC_LAT_O`). En Roma hay 232 palabras en total; en Atenas siguen siendo 36.
  - Lo enseñan dos maestros nuevos, con secciones (`T.S`) y lecciones de 6 palabras que se generan solas con `vocSecLessons`:
    - Valerio Probo, *grammaticus* de Berito (en `ro_grammaticus`): sustantivos, nombres propios, adjetivos y pronombres. Va sin barba: en el 80 los romanos se afeitaban.
    - Quintiliano, *rhetor* (en `ro_paz`): verbos, adverbios, conjunciones y preposiciones.
  - Los sustantivos y los nombres propios se sustituyen en los diálogos (año → annus, Júpiter → Iuppiter). «ayuda» solo se cambia detrás de un determinante.
  - Las demás palabras llevan `nos:1`: se aprenden y se repasan, pero no se sustituyen, porque romperían las frases en español.
  - Cada palabra lleva su enunciado (`en`), y las 19 que ya estaban en la lista general también (`VOC_LAT_EN`).
  - Las preguntas dan 4 opciones: la buena y 3 más de la misma lección.
- Depuración: `__d.RWQ()` expone también `VOC`, `VOCAB`, `vocz`, `vocToggle` y `vocWalk`. Pruebas en `t_voc.js` y `t_voc2.js`. Prueba en `scratchpad/tools/t_voc.js`.

### Novedades de la versión 105: game feel de las recompensas

Módulo «GAME FEEL 3: RECOMPENSAS» (prefijo `rw`, estado en `RW`, tick `rwTick` dentro de `gfTick`). Sustituye el aviso anterior de monedas (`coinFly`, que ya no se usa).
- **Ganar monedas** (`rwObols` → `rwGain`): las monedas saltan desde el diálogo (o desde el centro de la pantalla), quedan un instante en el aire girando y vuelan al monedero. Cada una suena al llegar con una nota que sube por una escala pentatónica.
  - El contador rueda número a número (`rwRoll`, `RW.shown`).
  - El «+N» junto al contador suma las ganancias seguidas en lugar de apilar avisos.
  - Con 10 o más monedas, también brilla la pantalla y suena un acorde.
  - Las monedas son de plata con «ΑΘΕ» en Atenas (el óbolo ático era de plata, con la lechuza y la leyenda ΑΘΕ) y de oricalco dorado con «SC» en Roma (el sestercio de época flavia era de latón y llevaba S·C).
- **Gastar** (`rwSpend`): unas monedas saltan del monedero y caen, suenan unas notas que bajan y un golpe sordo, y aparece «−N» en rojo apagado.
- El tintineo genérico `sfxCoin` se calla cuando ya suenan las monedas, para no duplicar el sonido. El original queda en `sfxCoin0`.
- **Esferas del caballo** (envoltorio de `horseXP`):
  - imán: las esferas a menos de 10 m se acercan al jinete (`rwMagnet`);
  - estallido de chispas y anillo en 3D (`rwBurst`/`rwParts`, que heredan la velocidad del caballo);
  - campana que sube de tono con la racha (5 s entre esferas) y aviso «✦ +1 · racha ×N»;
  - acelerón (`RW.dash`, multiplica la velocidad a caballo) con un golpe de campo de visión (`RW.fov`);
  - barra de experiencia dentro del indicador del caballo (`--hx`);
  - al subir de nivel: fanfarria, relincho, brillo y un gran estallido.
- **Lugar descubierto** (`rwDiscover`): un rótulo grande en el centro, con una línea que se despliega y tres notas de lira. Sustituye al aviso pequeño.
- **Subida de nivel de cualidad**: fanfarria de lira (`rwFanfare`), más larga al nivel 10; el número entra rebotando y un brillo cruza la tarjeta.
- Con «reducir movimiento» del sistema no hay partículas ni acelerón: solo el contador, el aviso y el sonido.
- Depuración: `__d.RWQ()` expone `RW`, `MOUNT`, `HORBS`, `hz`, `horseXP` y `rwDiscover`. Prueba en `scratchpad/tools/t_rw.js`.

### Novedades de la versión 104: progresión por niveles en las cinco cualidades

- **Pantalla de subida de nivel** (`lvlUpShow`/`lvlUpNext`, cola `LVQ`): al ganar un nivel aparece la cualidad, el nivel nuevo, el título, lo que se desbloquea y lo que traerá el siguiente nivel. Si se ganan varios niveles de golpe, salen uno tras otro.
- **Un título por nivel** (`QPROG`, masculino/femenino; `QPROG_R` da el título romano del nivel 10). Se ve en el menú y, con Kléos 2, el nombre del jugador sale en el HUD.
- **Un desbloqueo en cada nivel de cada cualidad** (`qUnlock`), entre otros:
  - Sophía: contador de estelas, transliteración del griego, huellas de Ovidio en el plano, dar clase, una moneda por estela nueva.
  - Lógos: cortesía (−10 % en la primera compra del día), regateo, Asamblea (Bema / Rostra), tribunal (kleroterion / Basílica Julia), simposio o cena.
  - Areté: salto, carga +2 bultos, caballo más rápido, pendientes, juegos de una fiesta y juegos de Olimpia (en Roma, los Sebastá de Nápoles).
  - Eusébeia: ayudar en los sacrificios, augurios de los dioses, oráculo gratis y siempre aceptado, visita a las Vestales en Roma.
  - Kléos: te saludan por la calle, fiado hasta −15, himation de color, busto y casa reconocida, niños que te siguen.
- **Figura del menú que evoluciona** (`progFigure`): crece con los niveles y, al llegar al máximo, se convierte en una estatua de bronce con tu nombre.
- **Cambios respecto a la propuesta:**
  - Eusébeia 4 es «ayudar en los sacrificios»: los particulares no entraban en la cella del templo.
  - Areté 3 es «+2 bultos» en lugar de nadar: el juego no tiene natación.
- **Pruebas** (`t_prog.js`, en Atenas y en Roma): pantalla de subida, todos los objetos `pg:`, las opciones nuevas de los personajes y de los dioses, el HUD y la figura del menú. Sin errores en ninguno de los dos modos.

### Novedades de la versión 103: pruebas completas (dos pasadas) y correcciones

- **Banco de pruebas automático,** en `scratchpad/tools`:
  - `t_qa.js` recorre todos los personajes y sus temas, las estelas, los dioses, los objetos (`EGX_OBJS`), las Musas, los ensayos, la llegada a cada destino, las esferas y los menús. Busca errores de programa, diálogos que no se ven, textos con `undefined`, `NaN` o `null`, identificadores repetidos y estelas superpuestas.
  - `t_story.js` juega el modo Historia entero; si falla una pregunta, prueba otra respuesta.
  - `t_mob.js` comprueba la interfaz en el móvil.
  - Usan `__d.QA()`, que da acceso a las tablas internas.
- **Primera pasada:**
  - Había un identificador de estela duplicado: `horos`. El mojón de hipoteca del campo se llama ahora `horos_hipoteca`, porque el capítulo 1 de la Historia y las curiosidades usan el del Ágora.
  - Las huellas de Ovidio de Delos, Creta, Lesbos y Troya no aparecían, porque esos destinos no tienen `town`. Ahora se colocan junto a `arrive` o al centro, buscando tierra firme.
- **Segunda pasada:**
  - Faltaba la etiqueta `<meta name="viewport">`. claude.ai la añade, pero hace falta para publicar el juego como web independiente.
  - En el móvil en horizontal, el diálogo pasaba 2 px de la pantalla (se arregla con `box-sizing:border-box`).
- **Resultado:** el modo Historia se completa en los dos modos (11 capítulos de Atenas y 11 de Roma) sin errores. En el modo libre no hay errores de programa ni textos rotos.
- **Avisos que no son fallos:** el sueño de Miseno, la boda y las salidas de la pirámide y del Faro abren directamente un minijuego, una escena o un viaje, sin diálogo. Delos, Creta, Lesbos y Troya tienen su propia forma de llegar, sin `arrive`.
- **No probado:** el modo en línea, porque necesita un servidor y otros jugadores.

### Novedades de la versión 102: las Metamorfosis completas (libros XI-XV)

- Se añaden 32 episodios de los libros XI a XV (`OVID.push` en el módulo de Ovidio). En total hay 104.
- Las huellas son ahora 40 en Atenas y 34 en Roma:
  - En Roma: la roca Tarpeya, la cabaña de Rómulo, la isla Tiberina (Esculapio), el templo del Divino Julio (César), la Porta Capena (Egeria), Cástor (Vertumno, en el Vico Tusco), Campania (la Sibila, Circe, Céix), Apulia (Diomedes), Etruria (Tages y Cipo), Regium (Escila, Galatea, Míscelo, Pitágoras) y Cartago.
  - En Atenas: Lesbos, Sardes (Midas), Traquis (junto a las Termópilas), Calcis (Áulide, Glauco), Salamina (Áyax), Delos (Anio), Samos (Pitágoras), Troya y Tesalia.
- El catálogo recoge los quince libros, y el ensayo tiene un párrafo nuevo sobre los últimos.
- **Ya no queda pendiente** ningún libro de las Metamorfosis.

### Novedades de la versión 101: las Metamorfosis de Ovidio (libros I-X)

Fuente: la edición de Gredos de J. C. Fernández Corte y J. Cantó Llorca (libros I-V, 2008; VI-X, 2012). Los resúmenes están escritos para el juego; no se copia la traducción. Todo está en el módulo «LAS METAMORFOSIS DE OVIDIO».

- **El catálogo:** `OVID` tiene 72 episodios de los libros I a X. Cada uno lleva libro (`l`), versos (`v`), título (`t`), en qué se transforma (`c`), un resumen (`s`) y dónde está su huella en cada modo: `A` en Atenas y `R` en Roma. La forma es `['p', estela, dx, dz]` o `['i', destino, dx, dz]`; en los destinos, el desplazamiento se multiplica por 2,4 alrededor de `town`.
- **El ensayo `OVID_ESSAY`:** se añade a la biblioteca en los dos modos. Habla de la vida de Ovidio, del poema, de su estilo, de su recepción (Bersuire, Tiziano, Bernini, el Siglo de Oro) y avisa del anacronismo en el modo Atenas.
- **Las huellas** (`ovidSetup`, `OVID_OBJS`): un pedestal con un rollo y una luz verde, con acción `ov:<id>`, que atiende `ovidAct`.
  - En Atenas hay 31 y en Roma 17, colocadas en lugares de mitos romanos: el Iseo, Apolo Palatino, Hércules Vencedor, el teatro de Marcelo (los Nióbidas), el Marsias del Foro, el Po, Nápoles y la Gran Madre.
  - Cada huella da +1 Sophía la primera vez y desde ella se puede abrir el catálogo (`ovidCatalog`).
  - Si se encuentran todas: título, +4 Sophía, +2 Kléos y 15 monedas. El progreso se guarda en `ovz()` (`state.ovid`).

### Novedades de la versión 100: urbanismo de Atenas y Roma

Los datos fijos están junto a `GATES` («el Pireo: marco de referencia…» y `ATH_DEMES`). Lo que se construye al empezar la partida está en el módulo «URBANISMO» (`urbSetup`, `pireoPlus`, `athUrbPlus`, `romaUrbPlus`, `urbTick`).

- **El terreno de Atenas, corregido:** antes nunca bajaba de la cota 0 (`rawH` acababa en `Math.max(h,a)`), así que el mar no se veía en la costa. Ahora puede quedar por debajo del mar solo mar adentro (s>0) o en las dársenas del Pireo (`pirWet`). La malla lejana se hunde 40 m en el Pireo (antes, 8) para que no asome sobre las dársenas.
- **El Pireo:**
  - Se ubica con `PIR0`, un punto de la costa en la línea de los Muros Largos, y `pirP(u,v)`: u a lo largo de la costa hacia el sureste, v tierra adentro.
  - Zea y Muniquia son dársenas excavadas (`PIR_BAYS`, `pirCarve`) con canal al mar. La colina de Muniquia se levanta en el terreno.
  - Edificios: muelles con torres en el Cántaro, cuatro pórticos del Emporio (con el Deigma) y la cuadrícula de Hipódamo, con manzanas de 2 × 2 casas y el ágora de Hipódamo con sus mojones. En Zea hay 13 cobertizos y una trirreme, y en Muniquia, 6 cobertizos. En la colina está el santuario de Bendis.
  - Estelas: el ágora, Zea, Muniquia, Bendis y las calles a cordel. La zona del puerto ahora es todo el Pireo (`pirIn`).
- **Los barrios de Atenas** (`ATH_DEMES`, `demeAt`): Melite, Coile, Colito, Cidateneo, Escambónidas, el Cerámico interior y Diomea.
  - En `buildHouses`, las casas de cada barrio se colocan en una cuadrícula con su propia orientación (a), su tamaño de casa (p), su proporción de casas de dos pisos (two) y una calleja cada blk casas y cada dos filas. Fuera de los barrios, siguen como antes.
  - Al entrar en cada barrio sale su nombre (zonas `demo_*` en `ZONES`), y cada uno tiene su estela.
- **Puertas y colinas de Atenas:** en `GATE_ANG` hay cuatro puertas nuevas: eria, diomea, halade y melitides. Las puertas que no son el Dípilon ni la Sagrada tienen estela con su nombre (`GATE_INFO`). Las colinas de las Musas y de las Ninfas también tienen estela.
- **Roma:**
  - El incendio del 80, en el templo de Júpiter, el Panteón, el templo de Isis y el teatro de Pompeyo: andamios, humo animado (`URB.smoke`), escombros, obreros y la estela `incendio80` (Dion Casio LXVI 24; Suetonio, Tito 8).
  - El templo de Vespasiano en obras, con una grúa de rueda, y obras en el Palatino.
  - Las Termas de Nerón, los arcos de los acueductos (la futura Porta Maggiore) y el campamento de los pretorianos. Antes de construir, `urbFree` comprueba que no choquen con otros edificios.
  - Puentes: se añade el puente Emilio (`bridge` en z=380), y los puentes Fabricio, Cestio, Emilio, Sublicio, de Agripa y de Nerón tienen estela con su nombre.
- En `__d` hay ahora funciones de prueba nuevas: `placeXZ`, `URB`, `PIR0`, `pirP`, `PIR_BAYS`, `ATH_DEMES`, `GATES`, `terrainH`, `floorAt`, `rawH`, `SEA_`, `TI` y `SC`.

### Novedades de la versión 99: artistas del 386 a.C. y del 80 d.C., con misiones de las cualidades

Todo está en el módulo «ARTISTAS DEL 386 a.C. Y DEL 80 d.C.». El estado se guarda en `artz()` (`state.art`), con las claves `st`, `ready`, `done` y `zeno`.

- **Cómo está montado:**
  - Los personajes se definen en `ART_A` y `ART_R`, y `artSetup()` los coloca: cerca de una estela con `artAnchor(id)` o de un destino con `artIsl(id)`.
  - Se habla con ellos a través de `egxObj`, con acciones que empiezan por `ar:` (Atenas) o `ro:` (Roma). Las atiende `artAct`, desde `egxAct0`.
  - Cada misión da puntos de una cualidad con `artMark(clave, cualidad, n)`, solo una vez. Los retos usan `finDuel`.
- **Atenas:**
  - Cefisodoto (en el Cerámico), con el niño Praxíteles y el boceto de la Eirene. Puedes posar para él (Areté 5 o más; +3 Areté) y encargarle tu estatua (60 óbolos, 3 días).
  - Parrasio (en la Stoa Pintada): un reto de ilusión pintada y Timantes (+3 Sophía).
  - Teodoto en Epidauro: la obra según las cuentas de IG IV² 1, 102 y los 900 dracmas de Timoteo (Lógos 4 o más; +3 Lógos y 10 óbolos).
  - Pánfilo de Sición, en Corinto: una lección de dibujo (+2 Sophía).
  - Un corego, junto al teatro: las Dionisias, solo en Elafebolión (se puede esperar a que llegue). Es el año 386, el de la primera reposición de una tragedia antigua (IG II² 2318) (+3 Kléos y +2 Eusébeia).
- **Roma:**
  - Un retratista en la Subura: las imágenes de los antepasados (Polibio VI 53; +2 Pietas) y un retrato pintado a la encáustica (80 sestercios).
  - Estacio, junto al templo de la Paz: una lectura pública (+3 Eloquentia).
  - Silio Itálico, en Campania: la tumba de Virgilio (+3 Pietas).
  - Un esclavo de Tito, junto a las termas de Tito: el Laocoonte, con una maqueta del grupo (Plinio XXXVI 37; +3 Sapientia).
  - Paris, junto al teatro de Pompeyo: adivinar mitos de pantomima (+2 Sapientia y +2 Fama).
  - Un pintor anciano, junto a la Casa Dorada: Fábulo y los grutescos (+2 Sapientia).
  - Un broncista, junto al Coloso: Zenodoro y el Mercurio de los arvernos. Hay que viajar a Lugdunum; lo detecta `artTick` (+2 Fama).
- **La obra encargada:** `artTick` comprueba si ya está hecha, y `artHouse()` la coloca en la casa: en Atenas, una estatua en el patio; en Roma, un retrato en la pared oeste.

### Novedades de la versión 98: misiones finales de todas las cualidades, carrera en 3D y recompensa de los sueños

El código está en los módulos «MISIONES FINALES DE LAS CUALIDADES» (`finz()`, que guarda en `state.fin`, y `FZ`) y «TODAS LAS ESFERAS DE SUEÑO».

- **Zonas especiales:** están en x 9500 y a 4200 m de altura. La pista de la carrera va en z 3000; el Telesterion (Atenas) y los Infiernos (Roma), en z 6000. `fzIn` las detecta y `finTick` ajusta la luz. `checkZone` y `regionName` las reconocen.
- **Carrera en 3D** (`race3d`, `raceTick`, `raceEnd`), en vez del minijuego en 2D:
  - Usa el mismo modelo de la carrera (`MG_ATAL.tick` y `MG_CAMILA.tick`), con 1 paso igual a 0,6 m.
  - Se corre solo: Mayús o W para esprintar, Espacio para lanzar una manzana. En pantalla táctil hay botones Esprint, Manzana y Abandonar.
  - Escenarios: en Atenas, un estadio con taludes, público y líneas de salida y llegada de piedra (balbís); en Roma, un trigal con un olivo en la meta.
  - El panel se llama `#race3d`; `MG.d` apunta a él para que funcione `mgSay`.
- **Lógos:**
  - Atenas: Gorgias en Larisa (`gorgiasAct` y `gorgiasDuel`). Cuatro temas y el reto del elogio de la sal: cuatro partes del discurso; con 6 puntos de 8 ganas. Solo se puede intentar una vez al día.
  - Roma: Quintiliano propone el juicio («¿Tienes un caso para mí?», `juicioAct`). Es una querella por un testamento ante los centúnviros, contra Régulo: cinco partes; con 8 puntos de 10 ganas.
- **Eusébeia:**
  - Atenas: los heraldos del Eleusinion (`eleusisAct`). Solo en el mes de Boedromión; se puede esperar hasta que llegue. La secuencia del 15 al 19 de Boedromión termina en un Telesterion en 3D (`telBuild`, `telAct`), con gradas, 42 columnas, el Anactoron y el hierofante. La revelación solo cuenta lo que se sabe.
  - Roma: el antro de la Sibila, junto a la ciudad de Latium et Campania (`sibilaAct`). Es un recorrido en 3D (`infBuild`, `infAct`): la rama dorada, el Averno, el vestíbulo, Caronte, Cerbero, Dido, el cruce, la puerta de Proserpina, los Elíseos con Anquises y las puertas del Sueño. El avance se guarda en `finz().sibSt`.
- **Kléos:**
  - Atenas: decreto de la Asamblea, que se pide al prítano Eucles (`decretoAct`). Concede proxenía, euergesía, énktesis y sítesis. Se coloca una estela en vivo, `decreto_pj`, junto al prítano, y se vuelve a crear al cargar la partida (`decretoStele`). `fDeeds()` resume tus hazañas.
  - Roma: Marcial lleva a los juegos inaugurales del Anfiteatro Flavio (`coliseoAct`): Carpóforo, Prisco y Vero, las bolas de madera de Tito y un epigrama con tu nombre.
- **Recompensas:**
  - Cada misión: +4 en su cualidad, +4 Kléos y unas 10-20 monedas.
  - La descripción de cada cualidad en el menú (`fx` de `QUAL`) dice ahora qué misión hay en el nivel 10.
- **Todas las esferas de sueño** (`dreamCheck`, `dreamFinale`, `dreamTick`):
  - Al completarlas aparece Hipnos en Atenas (Teogonía, Lemnos y las puertas de cuerno y de marfil) o la casa del Sueño de Ovidio en Roma (Somno, Morfeo, Fobétor y Fantaso).
  - Recompensa: 25 monedas, +3 Sophía y +3 Eusébeia. Además, cada mañana un sueño verdadero dice dónde está una persona que aún no conoces (`state.dreamGift`).
  - Las esferas con recompensa propia, como la boda, ahora también cuentan como vistas.
- **Corrección importante:** `egxAct` es ahora un envoltorio de `egxAct0` que muestra el diálogo si ha quedado abierto. Antes, los diálogos de la granja, el oráculo, la caverna y Atalanta podían abrirse sin verse en pantalla.
- **Aviso:** antes de añadir funciones de nivel superior, comprueba que el nombre no exista ya. `fNeed` ya existía, chocó y el juego dejó de cargar.

### Novedades de la versión 97: carrera contra Atalanta (Atenas) y Camila (Roma)

Todo está en el módulo «ATALANTA (Atenas) Y CAMILA (Roma)». El estado se guarda en `atz()` (`state.atal`).

- **Dónde están:** `atalSetup()` coloca a la heroína. Atalanta está junto al estadio de Olimpia, en la estela `estadio_olimpia`; Camila, junto a la ciudad de Latium et Campania. Se habla con ellas a través de un `egxObj` cuya acción es `at:atalanta`, y responde `atalAct`. Cada una tiene cuatro temas: Atalanta, la caza de Calidón, los pretendientes y las Hereas de Olimpia (Pausanias V 16); Camila, la *Eneida* VII y XI.
- **La carrera:** solo con Areté o Virtus 10. Es un minijuego del sistema MG, hecho con `atalRace(rival)`, que da `MG_ATAL` y `MG_CAMILA`. Se ve de lado, mide 420 pasos y hay que administrar el aliento: W para esprintar, Espacio para lanzar una manzana.
  - Ritmos de la rival: Atalanta, 10,8 (más 0,6 si vas por delante); Camila, 9,85 (más 0,3).
  - Simulado: a Atalanta no se le gana sin manzanas con ninguna estrategia. A Camila solo se le gana administrando bien el aliento.
  - Los datos de la carrera se llaman `G.pd` y `G.ad`. No hay que usar `G.d`, porque en el minijuego `G` es `MG` y `MG.d` es el elemento de la pantalla.
- **Las manzanas:**
  - Afrodita (`atalGodOpts`, dentro de `renderGodOpts`) da las tres manzanas de Támaso si tienes Areté 10 y Eusébeia 5. Solo hacen efecto si Atalanta está a menos de 16 pasos.
  - Si ganas usándolas, quedas en deuda: hay que darle las gracias a Afrodita. Si pasan 3 días sin hacerlo, `atalTick` aplica el castigo de Hipómenes en versión suave: −12 puntos de Eusébeia y un sueño de leones (Ovidio X 681-704).
- **Recompensas:** si ganas, corona y epigrama, +6 Kléos, +4 Areté y 10 monedas. Si pierdes, +3 Areté y +2 Kléos la primera vez.
- **Cambio en el sistema MG:** los minijuegos marcados con `own:true` no reciben la recompensa genérica de los sueños y usan sus propios textos en los botones («¡A correr!», «Repetir la carrera»).

### Novedades de la versión 96: la caverna de Platón y el Sueño de Escipión

Todo está en el módulo «LA CAVERNA DE PLATÓN (ATENAS) Y EL SUEÑO DE ESCIPIÓN (ROMA)». El estado se guarda en `CAV`, `cavz()` (`state.cav`) y `somz()` (`state.som`).

- **Dónde se construye:** solo cuando se entra (`buildCave`, `buildSomnium`), en x 9500, z −3000 y a 4200 m de altura, por encima de cualquier relieve. Los objetos con los que se interactúa son `egxObj`, con los prefijos `c:` y `sm:`, y los atiende `cavAct`. `cavTick`, dentro de `gfTick`, controla la luz: la caverna oscura con fuego, la subida que se aclara, el prado de día, las Ideas en blanco y, en Roma, el espacio estrellado sin mar. Al salir, `cavRestore` lo devuelve todo. `checkZone` y `regionName` reconocen las zonas nuevas.
- **Requisitos** (`cavReq`):
  - Atenas: Sophía 10, amistad íntima con Platón (afinidad 100) y haber terminado la Academia como discípulo.
  - Roma: Sapientia 10, amistad íntima con Epicteto y haber terminado la escuela de Musonio o la de Epicteto.
  - La opción aparece en el diálogo de Platón o de Epicteto (`cavOpts`), que explica lo que falta.
- **La caverna de Atenas** sigue la *República* VII y los cuatro grados de la «línea dividida» (VI 509d-511e):
  - Empiezas encadenado delante de la pared. Las sombras son las de figuras que pasan detrás de un murete, y tres de ellas llevan el nombre de personas que has conocido. Rompes las cadenas y te deslumbra el fuego.
  - Subes por una cuesta de 60 escalones que se va aclarando. Fuera, la luz te ciega. Hay que mirar el estanque de los reflejos y resolver el problema del *Menón* (el cuadrado doble se construye sobre la diagonal); entonces se abre la puerta de la luz.
  - En el mundo de las Ideas hay seis: el Caballo (con la burla de Antístenes), el Árbol (*Fedón*), lo Bello (*Banquete*), los cinco sólidos (*Timeo*), la ciudad justa (con las mujeres guardianas) y la llanura del Olvido (mito de Er, que enlaza con Mnemósine). Con cuatro de ellas puedes mirar el Sol, la Idea del Bien.
  - Al final hay que volver a bajar e intentar liberar a un prisionero. Funciona hacer preguntas, como Sócrates; con Lógos 6 el prisionero llega a girar la cabeza.
  - Recompensa: el título de philósophos, +4 Lógos, +5 Kléos, +2 Eusébeia y 10 óbolos.
- **Las anacronismos se avisan en el juego:** la *República*, el *Banquete* y el *Timeo* se escribieron después del 386.
- **Vínculos con el resto del juego:**
  - Delfos da una pista con Sophía 7 (`cavHint`, dentro de `oracAct`).
  - Antístenes, con «¿Qué piensas de las Ideas de Platón?», cuenta su burla de la caballeidad.
  - Aristóteles niño, cuando ya has terminado la caverna, propone que la forma está en las cosas.
- **El Sueño de Escipión en Roma** sigue a Cicerón, *República* VI 9-29:
  - Caminas por la Vía Láctea, rodeado de estrellas. Ves la Tierra con sus cinco zonas (el punto dorado es Roma) y las esferas que giran a su alrededor.
  - El Africano tiene cuatro temas, Paulo uno, y además está la música de las esferas, que suena de verdad (`cavMusic`).
  - Para despertar con recompensa hay que haber visto seis cosas. Recompensa: +4 Pietas, +3 Eloquentia y 10 sestercios.
- En `__d` hay ahora funciones de prueba nuevas: `cavEnter`, `cavz`, `somz`, `cavAct`, `CAV` y `cavIn`.

### Novedades de la versión 95: las cualidades tienen efectos claros

Los efectos están en el módulo de cualidades (`QUAL`, cuyo campo `fx` es el texto que se ve en el menú) y en los puntos donde se aplican. «Nivel − 1» significa que en el nivel 1 no hay ventaja.

- **Sophía / Sapientia:** como antes, más monedas por lección desde el nivel 3. Desde el nivel 4, en la pregunta de una lección aparece tachada y desactivada una respuesta falsa (`startQuiz`).
- **Lógos / Eloquentia:** el regateo. Rebaja un 2 % por cada nivel por encima del 1 lo que compras como mercader y sube un 2 % lo que vendes. El redondeo te favorece, y el motivo se lee junto al precio. Está en `comLogos`, que usan el `comPrice` de Atenas y el de Roma. También suben los precios de venta de la granja (`fPrice`).
- **Areté / Virtus:** un 2 % más de velocidad a pie por cada nivel por encima del 1 (antes era un 1 %). Las fuerzas máximas de la granja suben de 100 a 100 + 5 × (nivel − 1), con `fMax()`.
- **Eusébeia / Pietas:** como antes, una moneda más de los dioses y los sueños desde el nivel 3. En Delfos, la probabilidad de que el dios acepte la consulta es del 75 % + 2,5 % por cada nivel por encima del 1, con un máximo del 97 %. Desde el nivel 6, las primicias de la granja dan dos medidas de más en la cosecha en vez de una.
- **Kléos / Fama:** desde el nivel 3, la gente de la calle te reconoce, se vuelve hacia ti y te saluda por tu nombre (`qualGreet`, dentro de `qualTick`). Hay tres grupos de frases según el nivel (3-4, 5-7, 8-10), distintos en Atenas y en Roma. `klBonus()` da una moneda más por cada dos niveles por encima del 1 en los encargos de misiones y de los vecinos de la granja.
- En `__d` hay ahora funciones de prueba nuevas: `qualGreet`, `qLv`, `qAdd`, `fPrice`, `fMax`, `klBonus`, `startQuiz`, `openDialog`, `getS`, `getW`, `getP`, `getNPCS`, `setUi` y `comModeT`.

### Novedades de la versión 94: Delfos y las Termópilas, ampliados

Todo está en el módulo «DELFOS Y LAS TERMÓPILAS»: `delfosPlus`, `termoPlus`, `oracAct` y `delterTick`. Se llaman después de `farmSetup` en el arranque del mundo.

- **`placeLive`, función nueva:** crea al momento una estela (la añade a `PLACES` y a `signObjs`). `place()` solo apunta los datos en `PLACES`, y las estelas se dibujan una vez al construir el mundo, así que las que se añadían después no aparecían. Por eso no se veía la estela de la granja; ahora usan `placeLive` la granja, Delfos y las Termópilas.
- **Delfos** (Pausanias, libro X; Heródoto I; siempre con lo que ya existía en el 386):
  - La Vía Sacra en zigzag, empedrada, desde la puerta del recinto hasta el templo.
  - A la entrada, frente a frente: los almirantes de Lisandro (Egospótamos, 405) y el grupo de Maratón de Fidias.
  - Los tesoros de los sifnios (con dos cariátides), de los sicionios y de los corintios (el oro de Giges y Creso), además del de los atenienses.
  - La roca de la Sibila, la esfinge de los naxios sobre su columna y el altar negro de los quiotas.
  - El auriga de bronce (se cuenta su entierro en el 373), la lesche de los cnidios con las pinturas de Polignoto y las rocas Fedríades (Esopo).
  - Atenea Pronaia: el templo antiguo y el tolo, que empieza a construirse por estos años; los bloques esperan en el suelo.
  - Peregrinos con su cabra y un sacerdote. Un citaredo con su público, y se oye la lira al acercarse.
  - Una estela de los Juegos Píticos: en el 386 se celebran.
- **Consultar el oráculo** (`oracAct`, en la puerta del templo): se paga el pelanós (4 óbolos, según el acuerdo de Delfos con Fasélide) y se rocía la cabra con agua fría; si no tiembla, el dios no habla ese día (una probabilidad de un 25 %). Luego eliges entre tres preguntas. Las respuestas son inventadas y se avisa de ello; se añaden tres oráculos reales (Creso, el muro de madera, Sócrates). La primera consulta da +2 Eusébeia.
- **Termópilas** (Heródoto VII 175-233):
  - Un camino de tierra a lo largo del paso.
  - Paredes de roca del Calídromo junto al camino, más cerca en las tres «puertas» (occidental, del medio y oriental), cada una con sus pilares y su estela. Quedan huecos para Antela, las aguas calientes, el Colono y la senda de Anopea.
  - Bañistas en las aguas calientes, costras blancas de azufre y el altar de Heracles.
  - Un recorrido de la batalla en seis estelas: el primer día con los medos, los Inmortales, el segundo día, Megistias, el tercer día delante del muro, y los tespios y los tebanos.
  - El puesto de los focidios entre robles, en el monte (Heródoto VII 217-218).
  - La estela de los tres epigramas, con las cifras de Heródoto comparadas con las estimaciones actuales.
  - Viajeros con burros por el camino. En otoño, delegados de la Anfictionía en Antela.

### Novedades de la versión 93: el menú del juego (cualidades y opciones)

Todo está en el módulo «MENÚ DEL JUEGO», antes de `startGame`: `gmOpen`, `gmClose`, `gmRender` y `gmDo`.

- **Cómo se abre:** Tab, o Esc cuando el ratón no está capturado; el icono nuevo `bMenu`, el primero de la barra; o, en el móvil, el botón de menú, que antes abría la hoja `#mSheet`. Mientras está abierto, `ui` vale `'gmenu'` y se ocultan el HUD, los controles táctiles y los avisos.
- **Izquierda:** una figura humana en SVG (túnica y manto, el brazo levantado como un orador, una corona de laurel) con las cinco cualidades alrededor (`GM_POS`), cada una unida a una parte del cuerpo:
  - Sophía, a la cabeza.
  - Lógos, a la boca.
  - Eusébeia, al corazón.
  - Areté, al brazo.
  - Kléos, a la corona.
- **Cada tarjeta** muestra el nombre según el modo (griego o latino), la palabra griega, el nivel (`qLv`) y una barra con los puntos hasta el siguiente nivel (`QLV`). Al tocarla, abajo aparece qué es, cómo se sube y qué efecto tiene.
- **Tarjeta de resumen:** monedas, día y mes, lecciones aprendidas y lugares conocidos.
- **Derecha:** «Volver al juego» y una cuadrícula de botones con icono:
  - Diario, plano y biblioteca.
  - Pasar unas horas, vista, antorcha y caballo.
  - Sonido y balanceo de cámara, que muestran si están activados.
  - Pantalla completa y controles (este, solo en escritorio).
  - Guardar, cargar y cambiar de época.
- **Disposición:** en vertical, la figura queda arriba y los botones abajo; en horizontal bajo, las dos columnas, más compactas.

### Novedades de la versión 92: vecinos, fiestas del campo y la agricultura en la biblioteca

Todo está en el módulo «LA GRANJA 2», antes de `startGame`.

- **Vecinos** (`NBS`, `nbSpawn`, `nbTalk`; estado en `state.farm.nb`). Aparecen cuando la granja es tuya.
  - Atenas: Eufrósine (viuda, abejas y gallinas) y Cármides (viñas y un caballo). Roma: Fannia (flores y verduras de la vía Apia) y Sexto (liberto con un molino de mulas).
  - Cada uno hace encargos (`nbReq`): 2 o 3 unidades de un producto, en 7 días. Pagan el doble del precio más 2.
  - Cada encargo cumplido da +1 corazón, hasta 5.
  - Regalos a los 3 corazones: un perro guardián que pasea por la finca o una hoz de hierro (cosechar cuesta 5).
  - Regalos a los 5 corazones: colmenas, el buey de Cármides o el molino de Sexto (el trigo se vende un 50 % más caro).
  - Frases propias de cada vecino.
- **Fiestas del campo** (`FRUR`, `frurNow`, `frurDo`): se celebran una vez al año en el altar de la finca, y un aviso las anuncia al llegar el mes.
  - Atenas: Proerosia (arar cansa 3), Tesmoforias (semillas), Haloa (bendición de la cosecha) y Talisias (+1 corazón a los vecinos).
  - Roma: Sementivae (semillas), Cerealia, Robigalia y Ambarvalia (bendición), Vinalia rustica (+3 cestas de uva), Consualia (el grano vale más ese mes) y Saturnales (+1 corazón).
  - Cada fiesta lleva su texto y sus fuentes (Ovidio, Fastos; Catón 141; Teócrito VII; Varrón; Macrobio…).
- **Biblioteca:** el ensayo `agricultura` en `ESSAYS` (Atenas) y en `ROMA_ESSAYS` (Roma). Trata de cultivos, barbecho y rotación, aperos (arado, hoz, era, trillo, vallus, trapetum, prensa), almacenaje y calendario.
- **Libro de la finca:** ahora muestra los vecinos, sus encargos y las fiestas del mes.

### Novedades de la versión 91: la granja heredada (en los dos modos)

Todo está en el módulo «LA GRANJA», antes de `startGame`. El estado se guarda en `state.farm` (`farmz()`). La granja se monta con `farmSetup()` y `farmOfferSetup()`, que se llaman después de `m386Setup`. Los objetos son de tipo `egx`, con `act` que empieza por `f:`; `egxAct` los pasa a `farmAct` o, en el caso de la ofrenda, a `farmOffer`. `farmTick` se llama desde `gfTick`.

- **Lugar** (`farmFind`): una zona llana y libre fuera de la ciudad, buscada en anillos alrededor de la Academia (Atenas) o de la vía Apia (Roma). Una estela, `granja`, la marca en el plano, y al pasar a menos de 70 m sale un aviso.
- **Misión de amistad** (`farmerTalk`; estados de `f.q` del 0 al 5):
  1. Segar tres parcelas maduras del campesino.
  2. Llevar las primicias al Eleusinion (Atenas) o al templo de Saturno (Roma).
  3. Ganarse su amistad (`f.aff` hasta 5 corazones), charlando una vez al día o regalándole vino.
  4. Recibir la granja. En Atenas, un arriendo vitalicio a través del sobrino, porque un forastero no puede poseer tierra en el Ática. En Roma, un fideicomiso, porque un peregrino no puede recibir legados (Gayo II 285).
  - Los campesinos: Lamprias, del demo de Colono, cuyo hijo murió en la guerra de Corinto; y Ofelio, veterano de la Legión V, cuyo hijo murió en Judea.
- **Parcelas:** 8, y 12 con la mejora. Ciclo: sin arar, arada, sembrada y madura; tras cosechar vuelve a «sin arar».
  - `CROPS` según el modo, con los meses de siembra reales, los días que tardan, si necesitan riego y la cosecha.
  - De noviembre a marzo llueve (`farmRain`) y no hace falta regar.
  - Los cultivos con riego solo crecen los días en que se riegan.
- **Árboles:** aceitunas (noviembre a enero), uvas (agosto y septiembre) e higos (julio y agosto), una vez por temporada.
- **Animales:** gallinas (huevos por docenas), cabras (leche) y colmenas (miel cada tres días).
- **Cocina de la casa:** queso con 3 de leche; aceite con 3 aceitunas; mosto con 3 uvas, que en 5 días se hace vino.
- **Cansancio:** fuerzas 100. Arar cuesta 12 (5 con buey), sembrar 5, regar 4 y cosechar 8. Dormir en la casa avanza hasta las 6 de la mañana siguiente y las recupera.
- **Almacén:**
  - Vender todo, a un 50 % más los días de mercado (noumenia o nundinae).
  - Comprar semillas (1 cada saco).
  - Mejoras: buey (40), 4 parcelas más (30), colmenas (25), dos gallinas (8) y una cabra (12).
- **Altar:** ofrecer primicias da +1 de cosecha durante 15 días y Eusébeia.
- **Libro de la finca y consejo del mes** (`FMES`): Hesíodo, Trabajos y días, en Atenas; Catón, Varrón, Columela y Virgilio en Roma.

### Novedades de la versión 90: equivalentes romanos (año 80)

Todo está en el módulo «equivalentes romanos», antes de `startGame`. La época se elige después de cargar el código, así que lo que depende del modo se prepara al usarlo: `comMode()` cambia `COM`, `COM_EV` y `comPrice` la primera vez que se abre el comercio en Roma.

1. **Comercio desde el Emporio:**
   - Compras: trigo a Himilcón (Cartago), aceite de la Bética a Quinto Fulvio (Corduba), garum a Himilcón de Gades y plomo a Eros (Carthago Nova). Vendes a Tiberio Claudio Eutiques (`mercader`).
   - Estaciones: mar cerrado en invierno (trigo caro), flotas del trigo en verano, aceituna en invierno.
   - Noticias del puerto: la flota de Alejandría en Puteoli, los cien días de juegos de Tito, la reconstrucción tras el incendio del 80 (plomo), el garum de moda, piratas, el prefecto de la annona.
   - Textos según el modo con `comTxt()`: la annona; Josefo, sobre África y Egipto; Claudio, sobre los mercaderes; Vegecio, sobre el mar cerrado.
2. **Sueños jugables:**
   - `MG_CIRCO`, desde Félix (`auriga`): tres vueltas al Circo Máximo con cuatro facciones. Hay látigo con cansancio de los caballos, derrapes en las curvas por encima de 14, naufragium al chocar con la spina o el muro a más de 12, y delfines que cuentan las vueltas. El piloto de prueba gana más o menos la mitad de las veces.
   - `MG_MISENO`, desde Plinio: huir hacia el norte con tu madre de la mano, sacudiéndote la ceniza con Espacio, esquivando las piedras pómez y con una oscuridad creciente (Cartas VI 16 y 20).
3. **El debate de Claudio sobre los galos** (`CLAUDIO_R`, `claudioDlg`), desde Tácito (Anales XI 23-25; tabla de Lyon). Argumentos reales: Atta Clauso, los senadores de Vienne, los Balbos, Esparta y Atenas frente a Rómulo, los cien años de lealtad, el oro galo. Termina con «Todo lo que hoy se cree antiquísimo fue un día nuevo».
4. **Patrias** (`ORIG.roma`): Cartago, Gades, Lugdunum y Antioquía, con su estación y su paisano.
5. **Modo Historia, capítulo 11: «El pan de Roma»,** con Tercia. Recorrido: Emporio, Cartago (Himilcón), Alejandría (Herón) y vuelta. Tres preguntas: Josefo y los 8 meses; Egipto cerrado a los senadores; «pan y circo».
6. **Misiones** (`m386OptsR`, `m386SetupR`, `m386ActR`):
   - El tubo de plomo de las Termas de Tito, para Eros.
   - Las ánforas de los almacenes de Galba, para Quinto Fulvio; habla del monte Testaccio.
   - El oro de Las Médulas y el tesoro de Saturno, para Pintaio (Plinio XXXIII 78).

### Novedades de la versión 89: el game feel, también ajustado para Roma

- `gfInCity()` usa `romaInUrbs` en Roma e `insideWalls` en Atenas. Antes, en Roma se consideraba «fuera de la ciudad» todo el mapa: las cigarras y las luciérnagas salían en pleno Foro.
- En Roma, dentro de la Urbs, los pasos suenan a piedra (calles empedradas) y no se levanta polvo.
- Comprobado en el modo Roma: perros curiosos, gallinas, palomas, viento, diálogos que se escriben, monedas y la cinemática de la yegua con Félix.

### Novedades de la versión 88: game feel 2 (nueve ideas)

Todo está en el módulo «GAME FEEL 2», antes de `startGame`. `gf2Tick` se llama desde `gfTick`.

1. **Caballo vivo** (`horseAlive`):
   - Cuatro ritmos de cascos según la velocidad (`GAITS`: paso, trote, medio galope y galope), con salpicaduras en el agua y marcas en la arena.
   - En `audioTick` ya no suena `sfxHoof`.
   - La cola y la crin se mueven.
   - Parado, resopla y sacude la crin.
   - Al frenar de golpe a galope, derrapa con polvo y ruido.
2. **Animales que reaccionan** (`animalsReact`, `dovesTick`):
   - Gallinas, gallos, gansos, patos y codornices huyen aleteando y cacareando si corres hacia ellos o vas a caballo. Cabras, ovejas y cerdos se apartan.
   - Aparecen bandadas de palomas delante de ti, picoteando, y echan a volar al acercarte.
3. **Huellas** (`MARKS`, `footStep`): pisadas alternas en la arena (y en la tierra de los destinos) y marcas de cascos. Se borran a los 20-28 s; como máximo hay 140.
4. **Agua:**
   - Salpicaduras (`splash`, con partículas `PFX` y gravedad) y ondas que se abren (`ripple`) al andar o galopar por el agua.
   - Espuma en la orilla del mar (`foamTick`): busca la franja de terreno a la altura del mar, hasta 48 m de ti.
5. **Saludos** (`greetTick`): algunos paseantes levantan la mano y te saludan con un bocadillo de texto («¡Salud!», «¡Salve!»…), como mucho uno por persona cada minuto. Los vendedores del mercado levantan el brazo al pregonar.
6. **Viento** (`windMat`, `windTick`): las copas de los árboles (papel `foliage`, piezas `T_*`) se mecen en la GPU con rachas. Se inyecta en `placeModules`. Con la tecla K (balanceo desactivado), el viento es más suave.
7. **Diálogos que se escriben** (`TW`, un `MutationObserver` sobre `#dBody`):
   - Unos 110 caracteres por segundo en tiempo real; tocar el texto lo completa.
   - Respeta las etiquetas del texto (glosario, cursivas), y con el balanceo desactivado no se usa.
   - Nota de lira al abrir cada diálogo.
8. **Monedas que vuelan** (`coinFly`): de 1 a 6 monedas viajan hasta el contador de óbolos, que late al recibirlas.
9. **Noche y verano** (`nightTick`):
   - Luciérnagas que parpadean en las noches de verano (meses 4-7, es decir, de Targelión a Metagitnión), fuera de la ciudad.
   - Humo de los hogares por la mañana (6-9 h) y al atardecer (18-20:30 h), saliendo de algunas casas. Las casas griegas no tenían chimenea: el humo salía por el tejado.

### Novedades de la versión 87: polvo y la cinemática de la yegua

- **Polvo** (`DUST`, `dustPuff`, `dustGame`, llamado desde `gfTick`):
  - Nubecillas que salen de detrás de los cascos al galopar (a más de 7 de velocidad) sobre tierra o arena. En arena y desierto son más claras. No salen sobre pavimento, agua ni campos verdes.
  - Al correr a pie por la arena, una nubecilla de vez en cuando.
  - Se reutilizan 70 sprites como máximo.
- **Cinemática de la yegua** (`mareCine`, `cineTick` y `cineEnd`, sustituyen a la desaparición al atraparla):
  - Bandas negras y subtítulos. La yegua (montada con `mareRig`, que tiene un pivote en las patas traseras) se encabrita y patea con las manos mientras relincha (`sfxNeigh`), cae con un golpe y una nube de polvo (`sfxHoofThud`), se calma, se gira hacia su dueño y se va trotando, levantando polvo.
  - La cámara la toma de perfil y luego la sigue desde detrás de quien juega.
  - Dura unos 7 s. Se salta con Esc, Enter, Espacio o tocando la pantalla.
- **Después:** la yegua se queda junto a Eudico o Félix (`mareShow` con `q='caught'`). El objetivo y el diálogo de entrega dicen que volvió sola.

### Novedades de la versión 86: interfaz para móvil (vertical y horizontal)

Todo funciona con `body.tm`, que se activa si hay pantalla táctil (`isTouch`). El código está en el módulo «modo táctil», antes de `startGame`; `tmTick` se llama desde `gfTick`.

- **Pantalla limpia:**
  - Fuera la barra de iconos, la tarjeta de teclas, el glosario y el aviso «E…».
  - El panel de arriba a la izquierda es más compacto: el objetivo cabe en una línea y se despliega al tocarlo.
  - Minimapa pequeño: al tocarlo se abre el plano.
- **Menú (`#tMenu`, arriba a la derecha):** abre una hoja inferior (`#mSheet`) con iconos grandes y su nombre: diario, plano, biblioteca, hora, vista, antorcha, caballo, sonido, balanceo de cámara, pantalla completa y época. Arriba de la hoja va la fecha.
- **Joystick flotante:** aparece donde pones el pulgar en la mitad izquierda (`#joyZone`). Llevándolo al borde se corre (`keys.run`).
- **Botón de acción contextual (`#tTalk`):** un círculo naranja que solo sale cuando hay algo con lo que interactuar. Su icono depende de lo que sea (hablar, leer, mirar, esfera, mano, caballo) y encima aparece el nombre (`#tAName`).
- **Otros botones:**
  - Saltar; volando, se mantiene pulsado para subir, y aparece un botón para bajar.
  - Accesos rápidos que solo salen cuando sirven: caballo, si es tuyo; alas, si las tienes; antorcha, de noche.
- **Diálogos y ventanas:**
  - Los controles se ocultan en cuanto no estás jugando (`#touch.off`).
  - En vertical, el diálogo es una hoja inferior con las opciones en una columna de botones altos.
  - En horizontal (`max-height:520px`), el diálogo es un panel a la derecha con las opciones en dos columnas.
  - El diario, el plano y la biblioteca ocupan toda la pantalla, y sus pestañas se desplazan de lado.
- **Textos:** la pantalla de inicio muestra instrucciones táctiles (`.ctrT`) en lugar de las de teclado. El tutorial y los avisos ya no nombran botones que no existen.
- **Pruebas:** `scratchpad/tools/mob.js` emula un móvil, con `hasTouch` y `isMobile`, de 390×844 o 844×390.

### Novedades de la versión 85: perros callejeros curiosos (en los dos modos)

- **Qué perros son:** los 18 perros que deambulan por la ciudad y los de los diez destinos llevan `F.stray`.
- **Cómo se comportan** (`dogCurious`, enganchada al principio del bucle de `faunaTick`):
  - Si estás a menos de 14 m y vas a pie, a veces uno se acerca trotando: ladra (`sfxBark`), se sienta a tu lado mirándote, ladea la cabeza, mueve la cola y gime (`sfxWhine`).
  - Te sigue entre 18 y 35 s y luego se va. No vuelve hasta pasados entre 70 y 140 s.
  - Como mucho, dos perros a la vez.
  - Si montas a caballo, vuelas o te alejas, se van; ante el caballo, ladran.
- **Si pulsas E** con uno cerca (`dogTalk`, desde `faunaTalk`):
  - Dejar que te huela: se hace tu amigo y te sigue unos 2,5 minutos. La primera vez da +1 Eusébeia. Sale el perro Argos de la Odisea en el modo Atenas, y los perros fieles de Plinio y Columela en el de Roma.
  - Darle unas palmadas.
  - Apartarlo.
  - Saber qué raza es.

### Novedades de la versión 84: menús con iconos

- **Iconos SVG de trazo, hechos a mano** (clase `.ic`, 24×24, `stroke` = `currentColor`), sin dependencias. Se generaron con `iconos.py`; el SVG está escrito directamente en el HTML.
- **Barra superior:** solo iconos (`button.ib`). La tecla va en una esquina (`kbd`) y el nombre sale en un globo al pasar el ratón: es `aria-label`, mostrado con CSS `::after`, y se traduce con `i18nStatic`.
  - La fecha y el acontecimiento del día van en su propia línea, encima.
  - El icono de sonido muestra si está activado o silenciado (`aria-pressed`).
  - Botón nuevo `bKeys`: abre la tarjeta de controles.
- **Botones táctiles** (`#tbtns`): solo iconos grandes.
- **Diario:**
  - Las pestañas son iconos; el nombre solo aparece en la pestaña elegida (`.tl`). En el modo Historia, «Capítulos» cambia el `.tl`.
  - Guardar, cargar y cerrar son iconos.
- **Plano y biblioteca:** el botón de cerrar es una X. El del Mediterráneo es un globo, que se convierte en plano al cambiar (`setMed`).
- **Tarjeta de controles:** la barra de texto inferior (`#keys`) es ahora una tarjeta que aparece los primeros 12 s (`keysAutoTick`) y luego con el icono del teclado.
- **Sin cambios:** las opciones de los diálogos y la pantalla de inicio conservan su texto, porque es contenido.

### Novedades de la versión 83: game feel

Todo está en el módulo `GF`, antes de `startGame`. Los números para afinar están en `GF.k`.

1. **Movimiento:**
   - Inercia con `gfVel`: a pie se acelera en unos 0,2 s y se frena en 0,16 s; el caballo pesa (casi 1 s); al volar se planea (1,4 s).
   - Al chocar se pierde velocidad (`gfBlock`).
   - La subida y bajada en vuelo también se suaviza.
   - Golpe de cámara al aterrizar (`gfLand`, en la comprobación de suelo del bucle).
2. **Cámara** (`gfCam`, llamada al final de `placeCamera`):
   - Balanceo al andar, que sigue la longitud del paso, y vaivén lateral.
   - Inclinación al moverse de lado.
   - Inclinación en los giros: más fuerte volando y suave a caballo.
   - Balanceo de la barca.
   - Ángulo de visión más abierto al correr (+6), al galope (+8) y volando rápido (+11).
   - **Tecla K** o `prefers-reduced-motion`: quita el balanceo y los cambios de ángulo, para quien se marea. Se guarda en `localStorage` como `nostos-movcam`.
3. **Sonido:**
   - Pasos según el suelo con `gfStep` y `gfSurface`: piedra, tierra, arena, hierba y agua.
   - Ruido del aterrizaje (`sfxLand`) y un clic al interactuar (`sfxTap`).
   - Ambiente (`gfAudio`): cigarras en verano de día (junio a septiembre, lejos del mar), mochuelos de noche, gaviotas junto al mar y en el puerto, viento según la velocidad a caballo y en vuelo, y crujidos en la barca.
4. **Respuesta visual:**
   - Anillo en el centro al interactuar (`gfPulse`, en `interact`).
   - Cifras que suben al ganar óbolos (las detecta `gfTick`) o puntos de cualidad (`gfFloat`, en `qAdd`).
   - Resplandor dorado al subir de nivel (`gfGlow`).
   - Entrada suave del diálogo y del aviso de interacción (CSS `gfIn` y `gfPop`).
5. **Gente viva** (`gfPeople`): los paseantes parados te miran si pasas a menos de 4,5 m, y los que caminan se apartan (más si vas a caballo).

### Novedades de la versión 82: sacar partido a los diez destinos

Todo está en el módulo «sacar partido», justo antes de `startGame`. El estado se guarda en `state.m386` (`m386z()`). Las opciones de los personajes se añaden con `m386Opts(n,add)`, que se llama en `renderOpts` justo después de `egOpts`.

1. **Comercio por mar (`COM`, `comPrice`, `COM_EV`):**
   - Se compra a Teocrines (vino), a Protómaco (trigo y atún), a Cleóbula (tierra blanca de Melos, el pigmento) y a Polixena (madera). Se vende a Ctesón, el naviero del Pireo.
   - Los precios dependen de la estación (`calNow().mo`): el trigo, caro antes de la cosecha y en invierno; el atún, barato en otoño; el vino, caro en las Antesterias y las Dionisias; la madera, cara en primavera.
   - También dependen de una noticia del puerto que cambia cada día (`comEv`).
   - Caben 10 bultos con el barco propio y 4 sin él; sin barco se paga 1 óbolo de flete por bulto.
   - Ctesón explica el préstamo marítimo y la ley del trigo (Demóstenes XXXIV y XXXV; Lisias XXII).
   - Los precios están simplificados, y el juego lo dice.
2. **Dos sueños jugables en un lienzo propio** (`mgOpen`; bucle con `requestAnimationFrame` y teclado capturado):
   - `MG_SAL`, la batalla de Salamina, que se abre desde Carino. Hay que embestir de costado a más de 6 de velocidad. Los remeros se cansan. A los 40 s llega la brisa de Plutarco y las naves persas chocan entre sí. Gana quien hunde 5. Tienes 5 puntos de casco y 150 s, y un 35 % de las naves persas va a por ti.
   - `MG_ESF`, el buceador hilota de Esfacteria (Tucídides IV 26), que se abre desde Glauco. Faroles de las trirremes, aire limitado y 3 intentos.
   - La primera victoria da +3 óbolos, Sophía y Areté.
3. **El diálogo de los melios** (`MELOS_R`, `melosDlg`), desde Cleóbula: dos rondas con tres argumentos reales de los melios y la respuesta de Tucídides, una decisión final (resistir o rendirse), el desenlace y preguntas para pensar. Da +3 Lógos.
4. **Patrias nuevas para el forastero** (`ORIG.atenas`): Quíos, Rodas, Melos, Bizancio y Corcira, cada una con su próxeno, sus temas, sus frases y su reacción. También monedas nuevas (`FX_COINS`) para ellas y para Samos y Olinto.
5. **Modo Historia, capítulo 11: «La paz del Rey»** (`STORY_ATENAS.push`), con Eudemo, el padre:
   - Recorrido: Pireo, Bizancio (Protómaco), Quíos (Teocrines), Éfeso (Glauce) y vuelta al Pireo, viajando con `storyTravel`.
   - Incluye el texto de la paz (Jenofonte, Helénicas V 1.31) y tres preguntas.
   - Al final de la historia se menciona el viaje.
6. **Misiones** (`m386Opts` y objetos `EGX_OBJS` con `act` que empieza por `m:`; `egxAct` los pasa a `m386Act`; `m386Setup` va después de `egxSetup`):
   - **El escudo de Pilos:** Glauco pide que leas los escudos de la Stoa Poikile.
   - **Aristeas:** Cleóbula busca a su hermano, vendido de niño, que ahora es alfarero y liberto en el Cerámico.
   - **Las morías:** Eutifrón pide revisar los 5 olivos sagrados de Decelia, uno de ellos un tocón (Lisias VII).
   - Cada misión da 6 óbolos y Kléos.
- **Para las pruebas,** `__d` incluye ahora: `storyResume`, `storyFire`, `curStoryStep`, `regionOf`, `m386z`, `COM`, `comPrice`, `MG`, `MG_SAL`, `MG_ESF`, `mgOpen`, `mgStart`, `ORIG`, `FX_COINS` y `STORY_ATENAS`.

### Novedades de la versión 81: arreglo de las alas de cera

- **El fallo:** el laberinto de Creta está a 800 m de altura (`KNOS.y`), y la altura de vuelo se mide sobre `terrainH`. Al desplegar las alas junto a Dédalo, el juego creía que volabas a 800 m y fundía la cera al instante.
- **El arreglo:** `toggleWings` no deja volar si estás a más de 300 m sobre el terreno, es decir, en el laberinto o en la Gran Pirámide, y explica que hay que salir al aire libre. El aviso de Dédalo al entregar las alas lo dice también.
- **Por seguridad,** el tick de vuelo pliega las alas, sin fundirlas, si se da esa situación.

### Novedades de la versión 80: vida en los diez destinos del 386

Todo está en el módulo `VIDA386`, después del de los diez destinos. Cada función se encadena al `extra` de su entrada en `SIMPLE_GR`.

- **En todos los mapas** (`vidaComun`): vecinos con frases propias, perros, gallinas, cabras, cerdos o gatos (`faunaAdd`), y árboles (`destTrees`).
  - Los árboles se plantan al final y no crecen a menos de 9 m de ninguna estela (huellas con `reserve:true`, que no salen en el plano).
  - `o.pads` es una novedad de `defineSimple`: reserva sitios libres de los árboles que se plantan al crear el mapa.
- **Verdes:** Samos, Quíos, Corcira, Bizancio, Olinto y Pilos llevan `green:true`.
- **Escenas, cada una con su estela:**
  - Salamina: pescadores remendando redes.
  - Melos: telar de pesas junto a Cleóbula.
  - Samos: procesión al Hereo (las Tonaia).
  - Quíos: lagar con dos pisadores y un homérida recitando ante su público.
  - Rodas: dos barcos más en el puerto y púgiles entrenándose con su entrenador.
  - Corcira: el islote de la «nave de piedra» de los feacios.
  - Bizancio: atalaya del vigía de los atunes y puesto de pescado.
  - Olinto: mujeres hilando.
  - Pilos: Esfacteria (`rocaAlargada`) cerrando la bahía y pescadores hilotas.
  - Decelia: olivos jóvenes replantados (los olivos sagrados; Lisias VII).
- **Conversaciones** (`CONVS_ATENAS`), una por mapa: Artemisia en Salamina, los niños vendidos que vuelven a Melos, Pitágoras, el vino, la isla nueva de Rodas, la guerra civil de Corcira, el trigo que espera el viento, la liga de Olinto, los dos mil hilotas desaparecidos (Tucídides IV 80) y la vuelta a casa en Decelia.
- **Diez curiosidades** (`CURIOS`), leídas en las estelas.

### Novedades de la versión 79: diez destinos más del 386 a.C. (modo Atenas)

- **Islas** (solo en barco, puerto al oeste): Salamina, Melos, Samos, Quíos, Rodas y Corcira.
- **Costa** (barco y camino): Bizancio, Olinto y Pilos. Pilos se une a Itome por un camino (`WORLD_LINKS`).
- **Interior:** Decelia, con el arriero.
- **Dónde está el código:** en la lista `ISLANDS` van antes de Náucratis, para que desde Salamina no se vean las pirámides de Menfis. El módulo «diez destinos» está antes de la fauna: `SIMPLE_GR`, `MED_POS` y un personaje inventado con lección, test y fuentes por lugar (`destNPC`).
- **Elementos de cada mapa:**
  - Salamina: cueva de Eurípides y trofeo.
  - Melos: obsidiana.
  - Samos: Hereo (más pequeño que el real, y se avisa) y boca del túnel de Eupalino.
  - Quíos: viña y ánforas.
  - Rodas: estatua de bronce de Diágoras.
  - Corcira: templo de Ártemis.
  - Bizancio: aduana del diezmo.
  - Olinto: mosaico de guijarros.
  - Pilos: trofeo.
  - Decelia: recinto fortificado y estela de la fratría.
- **Ayudantes nuevos:** `tropaion`, `bronzeFigure`, `vinesAt` y `pebbleMosaic`.
- `buildSimple` ya no pone arriero en las islas sin camino (`I.land` falso).
- **Pendientes del mapa:** quedan sin mapa otros lugares (Egospótamos, Tasos, Lemnos, Citera, Ítaca…). Filipos, Filipópolis y Megalópolis todavía no existen en el 386.

### Novedades de la versión 78: Egipto vivido

Todo está en el módulo `jero*`/`egx*`, después del de Egipto.

- **Tu nombre en jeroglíficos:**
  - Lo escriben Padiset, Wennefer o Harsiesis (`egOpts`, `jeroDlg`).
  - `jeroSigns` traduce el nombre a signos de un solo sonido (`JERO`, con dígrafos ch, ll y qu; c y g suaves).
  - Se muestra en un cartucho (fuente Noto Sans Egyptian Hieroglyphs, cargada desde Google Fonts al abrir el diálogo) con la tabla de signos y la explicación de Champollion.
  - Se guarda en `state.jero` y aparece en el Diario, pestaña «Forastero».
- **Objetos `EGX_OBJS`** (de tipo `egx`, abren `egxAct`; solo son interactivos si estás a menos de 20 m de su altura).
- **La Gran Pirámide:**
  - Modo Roma: entrada por la cara norte (2 sestercios, según Estrabón). El interior (`egPyrInterior`, `PYR`) está a 900 m de altura, sobre la propia planta de la pirámide: corredor de entrada, Gran Galería con bóveda escalonada, antecámara y cámara del rey de granito con el sarcófago vacío. Hay un objeto para salir.
  - Modo Atenas: la entrada está cerrada y se cuenta la leyenda de Heródoto.
- **El Faro (modo Roma):** «Subir» lleva al segundo piso (una plataforma a 92 m, `EGX.faro`); «Bajar» devuelve a la entrada.
- **La crecida del Nilo:**
  - `egFields` crea unos 14 campos por mapa de Egipto que cambian según `egSeason(mo)`: inundados en ajet (julio a octubre), limo y luego verdes en peret, dorados en shemu.
  - Aviso al entrar en cada estación (`egxTick`).
  - **Nilómetro** en las dos Menfis: lectura en codos según el mes y el año, con su interpretación (el refrán de los codos en Roma; Heródoto en Atenas).

### Novedades de la versión 77: Egipto en los dos modos

Todo está en el módulo `eg*`, antes de `startGame`.

- **Red `eg` (`landDests`):** se llega por mar al puerto y desde allí se remonta el Nilo, como viaje «por tierra», hasta Menfis. El centro de la red es `naucratis` en el modo Atenas y `alejandria` en el modo Roma.
- **Banderas nuevas en los destinos:**
  - `flat`: el borde del mapa casi no sube (cambio en `islandBase`);
  - `desert`: sin los árboles por defecto (afecta al bucle de `buildIslands` y a `destTrees` de Roma) y `green` en falso.
- **Funciones auxiliares:**
  - `nileX` (el cauce del Nilo) y `egNile` (río ancho con cañas y barcos);
  - `egTint` (desierto lejos del río, verde cerca);
  - `egPalms` (palmeras instanciadas con 8 hojas);
  - `egPyramid`, a tamaño real: 230, 215 y 105 m de lado;
  - `egStepPyramid`, `egPylon`, `egTemple` (pilono, patio y sala hipóstila) y `egHouses` (casas de adobe de techo plano);
  - `egSphinx(…,buried)`, `egApis`, `egObelisks` (modelo `B_obelisk`) y `egPier` (muelle en la orilla).
  - `MED_POS` y `FX_COINS` ampliados.
- **Modo Atenas (386 a.C.):**
  - **Náucratis** (`padiset`, escriba e intérprete), con el Nilo, el Helenion, el templo de Apolo de los milesios, el de Afrodita y el recinto egipcio. Estelas: Amasis y el puerto, el regalo del río, el papiro, Hakor contra el Gran Rey, el Helenion y el recinto egipcio.
  - **Menfis** (`wennefer`, sacerdote de Ptah), con las pirámides, la Esfinge enterrada en la arena hasta el cuello (Heródoto no la menciona), la pirámide escalonada, el templo de Ptah y el buey Apis. Estelas: las pirámides según Heródoto, Ptah, Apis, Saqqara y el embalsamamiento.
- **Modo Roma (80 d.C.):**
  - **Alejandría** (`heron`, Herón de Alejandría, histórico, en `ROMA_HIST`), con el Faro de tres pisos y fuego, el Museo y la Biblioteca, el Soma, el Cesareo con dos obeliscos, el Serapeo y el lago Mareotis. Estelas: Faro, Museo, Soma, Cesareo, el trigo de Roma, los judíos y el Faro de cerca.
  - **Menfis** (`harsiesis`, sacerdote y guía), con la Esfinge desenterrada, su altar y su escalinata, y un nilómetro. Estelas: las pirámides para los viajeros (Plinio), la Esfinge, Tito y el buey Apis (Suetonio, *Tito* 5), el nilómetro y Memnón.

### Novedades de la versión 76: días de mercado

Todo está en el módulo `mkt*`, antes de `startGame`.

- **Puestos con vendedor y pregón:** los acontecimientos con `stalls:true` llaman ahora a `mktStalls`.
  - Hay 8 puestos por modo (`MKT_TIPOS`), cada uno con su mercancía modelada, un vendedor, un letrero y pregones (`mktTick`).
  - Roma: verduras, aves y huevos, quesos, cerámica, calzado, aceite y vino, miel y frutas.
  - Atenas: higos y aceitunas, ajos y cebollas, quesos, cerámica, lana, coronas, legumbres y miel del Himeto.
- **Atenas, mercado de la noumenia:** acontecimiento nuevo `noumenia`, el día 1 de cada mes del juego (cada 5 días), de 7 a 13 h. Está al final de `EVENTS_ATENAS`, así que los otros acontecimientos tienen prioridad.
- **Escenas** (`mktSetup`, con el motor de `vu*`):
  - campesinos que llegan por las 3 primeras `ROADS` con un burro cargado y cestas, de 6 a 9 h;
  - inspectores recorriendo los puestos de 8 a 12,5 h: en Roma, un edil con un esclavo público que lleva las pesas y otro ayudante; en Atenas, dos agoránomos y un ayudante con una medida (*Constitución de los atenienses* 51).
  - Solo aparecen los días de nundinas (Roma) o de noumenia (Atenas).

### Novedades de la versión 75: oficios con su trabajo, sus pregones y sus sonidos

Todo está en el módulo `ofic*`, antes de `startGame`.

- **Talleres y puestos:** se crean con `oficio({...})` y la lista está en `OFIC`.
  - Llevan figuras animadas: martillo, pisar en la tina, girar el molino (el burro es el modelo `donkey` de Blender) y brazos.
  - Al acercarse aparece su nombre; a menos de 9 m, una explicación una vez al día; a menos de 18 m, un pregón cada 30-55 s.
  - Abren de 6,5 a 18,5 h.
- **Sonidos sintetizados** (`sfxOficio`): yunque, campana del pescado y rumor del molino.
- **Roma:**
  - Subura: panadería con molino de burro y horno (Eurísaces), lavandería y tintorería (bataneros, la orina y el impuesto de Vespasiano, «el dinero no huele»), barbería y herrería.
  - Foro Boario: taberna de comidas (*thermopolium*).
  - Junto a las Termas de Tito: vendedor de salchichas (Séneca, Cartas 56).
- **Atenas, en el Ágora:**
  - zapatería (Simón y Sócrates);
  - puestos del pescado (la campana; Estrabón XIV 2.21);
  - barbería (los chismes; Lisias XXIV 20; Plutarco, *Nicias* 30);
  - fundición de bronce junto al Hefestion;
  - panaderas (*Las avispas*).

### Novedades de la versión 74: vida urbana, el ritmo del día y escenas públicas

Todo está en el módulo `vu*`, antes de `startGame`.

- **El ritmo del día** (`vuAct(h)`):
  - Cada paseante tiene un rango fijo `w.rk`. Si supera la actividad de la hora, está en casa (`w.home`): ni se ve ni se mueve.
  - Roma: noche 12 %, alba 45 %, mañana 100 %, siesta de las horas sexta y séptima 32 %, tarde de termas 72 %, anochecer 50 %.
  - Atenas: noche 10 %, alba 40 %, ágora llena 100 %, mediodía 55 %, tarde 60 %, anochecer 35 %.
  - Se actualiza con `performance.now()` cada 1,2 s, porque el tiempo de juego avanza poco en entornos lentos.
  - Los transeúntes dicen frases según la hora (`VU_BARKS`, `vuBark`, la mitad de las veces).
- **Escenas** (`vuMake` y `vuScene`): grupos en formación que recorren una polilínea a ciertas horas. Admiten `loop`, `arrive` (llegar y quedarse) y `stop`, y muestran un aviso al acercarse.
  - **Roma, el pretor:** un pretor con seis lictores y sus fasces, sin hacha dentro de la ciudad, más su séquito. Da vueltas por el Foro de 8 a 12 h.
  - **Roma, el funeral noble:** flautistas, plañideras, actores con las máscaras de los antepasados, el lecho a hombros y la familia de luto. Va por la Vía Sacra hasta los Rostra (Polibio VI 53), los días con día % 3 == 1, de 9 a 11,5 h.
  - **Roma, los carros de noche:** carros con mula por las 6 primeras `ROADS`, de 21 a 5 h (la ley de César).
  - **Atenas, ¡A la Pnyx!:** los días de asamblea, a las 6-8 h, los ciudadanos corren del Ágora a la Pnyx porque solo cobran los primeros. En la Pnyx, dos arqueros escitas.
  - La cuerda roja **no** se usa: es del 425 a.C. (*Los acarnienses*). En el 386 a.C. ya se pagaba la asistencia (*Las asambleístas*), y el aviso lo explica.

### Novedades de la versión 73: los fastos, el calendario romano

Basado en N. F. Marqués y J. A. Vizcaíno, *Un año en la antigua Roma* (2018). El texto extraído está en el scratchpad (`anyo_out/libro.txt`, y los encabezados por mes en `anyo_out/meses.txt`). Los textos del juego son propios: el libro se ha usado para elegir los días y comprobar los datos.

- **`FASTI_R`:** los días señalados de cada mes, de 5 a 8 por mes, con fecha real.
  - En el modo Roma aparecen al principio de la pestaña «Fiestas» del diario (`fastosHTML`), con el mes siguiente.
  - Al empezar cada mes sale un aviso de las Kalendas (`fastosTick`).
- **Fiestas en su mes:** `festOfDay` se envuelve en el modo Roma para que las fiestas del ciclo caigan en su mes real (`festMonth` lee el mes del campo `month`). Los meses sin fiesta del ciclo no tienen celebración.
- **Hora romana en el marcador:** `horaRomana`, de la hora prima a la duodécima, y la noche como vigilias.
- **Personaje nuevo `scriba`** (Sexto Verrio, escriba de los pontífices, junto a la Regia) con 6 temas:
  - cómo se cuentan los días (Kalendas, Nonas, Idus, cuenta inclusiva);
  - el calendario de Rómulo, Numa y César;
  - los días fastos, nefastos y comiciales y las nundinas;
  - las horas y el reloj de Catania;
  - los juegos seculares;
  - la semana planetaria.
- **Estela nueva:** `ro_fastos`, «Los fastos y la Regia».

### Novedades de la versión 72: el Capitolio con su forma real

- **Relieve:** `RHILLS` sustituye la antigua meseta única a 37 m por tres elevaciones:
  - el Capitolium, al sur (−228, 22; 32 m), con el templo de Júpiter, que ahora está ahí y mira al sur;
  - el Arx, al norte (−218, −108; 38 m), con Juno Moneta trasladado allí y el augur (el auguraculum);
  - el Asylum, una hondonada entre ambos (−214, −42; 21 m), detrás del Tabularium.
- **Clivus Capitolinus:** se excava y pavimenta en `romaH` y `romaPaved` siguiendo la polilínea `CLIVUS` (función `clivusAt`). Sale del Foro junto al templo de Saturno y llega al Capitolium. Tiene estela nueva, `ro_clivus`.
- **Otros cambios:**
  - La zona «Capitolio» abarca las dos cumbres.
  - La estela de Júpiter se ha movido delante del templo.
  - `romaCity` no pone casas en el Capitolio (prohibido desde Manlio, 384 a.C.).

### Novedades de la versión 71: el culto doméstico romano

Todo está en el módulo `cult*`, antes de `startGame`. El estado se guarda en `state.culto`: `n`, `ok`, `d`, `foc`, `corF`, `lem` y `avis`.

- **Calendario de los ritos:** cada mes del juego dura 5 días; el 1.º son las Kalendas, el 3.º las Nonas y el 5.º los Idus (`cultDia`).
- **Larario interactivo** (`CULT_OBJS`, de tipo `culto`, que abre `cultoAct`):
  - Está en la Domus del Celio (Filero te deja ofrecer como huésped) y en tu casa del Quirinal (la acción `altar` de `hogarAct`).
  - Hay cinco ofrendas posibles (`CULT_OFR`). En los días de fiesta lo propio es la guirnalda (Catón 143).
  - El hogar de la cocina (contexto `focus`) permite la porción para los Penates y la corona en los días de fiesta.
- **Rito de las Lemurias** (`lemuria`, `LEM_PASOS`, Ovidio, Fastos V): 7 pasos.
  - Solo cuenta de verdad en el mes Maius y a medianoche; en otro momento se puede practicar.
  - Avisos al empezar febrero (Parentales) y mayo (Lemurias) en `cultTick`.
- **Personaje nuevo `avia`** (Cecilia Paulina, en la domus) con 7 temas y 7 más en `MORE.avia`:
  - Lares, Penates, Genio y Juno, Vesta, Manes y Lemures, Parentales y Caristia, y los ritos de paso (bula, lúnula, toga viril).
  - Lo que se ve en la pintura del larario y las serpientes agathodaímones.
  - Las figurillas y los lararios de los oficios.
  - El altar de la cocina y quién dirige los ritos.
  - Los sueños de los muertos (Cicerón, Sobre la adivinación I 57) y las larvas de los banquetes (Petronio 34).
- **Estelas nuevas en la domus:** `domus_penates`, `domus_genio`, `domus_lemures`.
- Las fiestas de Parentalia y Compitalia ya existían: no se han duplicado.
- **Documentación:** N. F. Marqués González, *¡Que los dioses nos ayuden!* (2021), capítulo «Religión vivida en familia». El texto extraído está en el scratchpad, en `dioses_out/libro.txt`; tiene más capítulos útiles sobre religión pública, adivinación, magia y amuletos.

### Novedades de la versión 70: cuadernos de viaje para el profesorado

- **El alumno:**
  - En el Diario, pestaña «Forastero», el botón «Entregar mi cuaderno» descarga `cuaderno_Nombre.txt` (`fxEntregar`, que usa `offerDownload`). También hay un botón para copiar el texto.
  - El archivo es texto legible y, tras `---DATOS---`, el JSON para importarlo (`fxCuadData`, `fxCuadTxt`, `fxCuadFile`).
  - Incluye los dos modos si en ese navegador hay partida de ambos: el otro modo se lee de su clave de localStorage.
- **El profesor:**
  - En el panel (º, clave «mentor»), el botón «Cuadernos de viaje de los alumnos» abre `fxProfeCuadernos`.
  - Desde ahí se pueden abrir varios archivos a la vez, pegar uno, ver el del propio navegador o descargar todos en un solo archivo.
  - La lista (`FXCLASE`) solo vive en memoria y se ordena por nombre.
- La Guía (Para el profesorado) lo explica.

### Novedades de la versión 69: el protagonista es forastero

Todo está en el módulo `fx*`, insertado antes de `startGame`. El estado se guarda en `state.fx`, que crea `fxz()`: `st` ('xenos'/'meteco'), `prost`, `ciu`, `tes`, `cuad`, `coins`, `nostos` y `warn`.

- **Patria:**
  - Se elige al crear el personaje (`#pjOrig`) o después, en la pestaña nueva del Diario «Forastero» (`jTab==='fx'`, `fxJournal`). Queda bloqueada cuando ya eres meteco o ciudadano.
  - Patrias de Atenas (`ORIG.atenas`): Mileto, Siracusa, Tebas, Corinto, Tracia y Náucratis.
  - Patrias de Roma (`ORIG.roma`): Malaca, Massilia, Alejandría, Atenas, Britania y Lepcis Magna.
  - Cada patria tiene un paisano con su propia conversación, frases de los transeúntes (un 20 % de `bark`) y una reacción en el primer saludo (`pjGreet`).
- **El paisano** (`PAISANO`, id `paisano`, el mismo objeto en los dos modos):
  - Usa getters: su nombre, título y temas dependen de la patria.
  - Su posición es un getter en `NPC_POS`: en Atenas, junto a Lisias; en Roma, en las estaciones de los municipios, junto al Templo de la Paz.
  - `fxRelabel()` rehace su etiqueta al cambiar de patria.
- **Atenas, inscripción como meteco:**
  - El paisano hace de prostátes. El demarco de Mélite (`DEMARCO`, nuevo personaje) cobra el metoíkion: 72 óbolos, o 36 para las mujeres.
  - Avisos a los 4 días y aviso del sicofanta a los 10 (`fxTick`).
  - Para la casa de Formión ahora hace falta ser meteco.
  - Mensaje en la Pnyx (`fxZone`).
  - Xenelasía en Esparta: aviso a los 150 s y expulsión hasta la llegada a los 300 s.
  - Cambistas al llegar a las polis con moneda propia (`FX_COINS`, `fxArrive`): un óbolo y una explicación.
  - Dato de viaje sobre la pentekosté.
- **Roma, ciudadanía:**
  - El duunviro de Malaca (`MALACITANO`, en Corduba) ofrece el camino del derecho latino (Plinio III 30; ley Flavia municipal), por 200 sestercios.
  - El resultado: «Tito Flavio / Flavia + nombre» (`fxNombre`) y el avatar con toga (`playerLook`).
  - La vía de la casa (petición al emperador) también da `fx.ciu`, y la ciudadanía por derecho latino desbloquea la compra de la casa.
- **Hospitalidad:**
  - Con cualquier personaje de un destino aparece la opción «Pedir hospitalidad», que da un sýmbolon o una tésera.
  - `fareOf` envuelve a `fareOf0` y cobra la mitad saliendo de una ciudad donde tienes anfitrión.
- **Cuaderno «¿Y en tu tierra cómo es?»** (`FX_COMPARA`, seis personajes por modo): respuesta libre que se guarda en el diario y termina con la reflexión de Heródoto III 38.
- **Nóstos:** con 12 lecciones, o al ser meteco o ciudadano, el paisano ofrece volver o quedarse. Hay un epílogo según la patria, el estatus y los anfitriones (`fxEpi`).
- Pendiente: traducir los textos nuevos; quizá mostrar el cuaderno en el panel del profesor.

### Novedades de la versión 68: funciones en todos los teatros

- **Sistema genérico:**
  - `romaTheatres()` / `updateRomaTheatre()` valen ahora para cualquier teatro de `ROMA.theatres`, en ambos modos.
  - Cada obra de `ROMA_PLAYS` se asocia a su teatro por nombre (`thn`); las antiguas usan `th` 0/1 vía `ROMA_THN`.
  - `romaTheatres()` es idempotente. Se llama al construir Roma, después de `buildRomaDests()` y, en el modo Atenas, en `bootWorld`.
  - Opciones nuevas de cada obra: `chorus:{n,c,f,s}` para el coro griego en la orquesta, `dance` para la pantomima y un tercer elemento `true` en `cast` para personajes femeninos.
  - `THEA_NOTE[nombre]` es la explicación que sale en la estela del programa.
  - El programa de Pompeyo y Marcelo conserva su texto y su id (`ro_prog0/1`).
  - `noPlays` ya no tiene efecto.
- **Modo Roma (dos funciones al día, de 9 a 12 h y de 15 a 18 h):**
  - **Neápolis:** Menandro en griego, El misántropo y El escudo, con una nota sobre los Sebastá y Nerón.
  - **Saepinum:** atelanas (Papo derrotado, de Novio; Maco soldado, de Pomponio). Solo quedan los títulos; los argumentos están reconstruidos y se dice.
  - **Verona:** El que se atormenta a sí mismo, de Terencio, y la pantomima de los trabajos de Hércules.
  - **Tarraco:** Los cautivos, de Plauto, y un mimo, El cazador de herencias (reconstruido).
  - **Emerita:** la pantomima Dido abandonada (Eneida IV) y La maroma, de Plauto.
  - **Carthago Nova:** El cartaginés, de Plauto, con sus versos en púnico, y la pantomima de Perseo y Andrómeda.
  - **Lugdunum:** Edipo, de Séneca (con la duda de si se representaba o solo se recitaba), y la pantomima El juicio de Paris.
- **Modo Atenas:**
  - Nueva función `greekTheatre()`: gradas de tierra y madera, orquesta con thymele, escena de madera con paraskenia y un tablado bajo.
  - **Pireo:** teatro nuevo con Pluto y Las asambleístas, de Aristófanes (Dionisias del Pireo; Tucídides VIII 93).
  - **Corinto:** teatro nuevo con Edipo rey (con el mensajero corintio) y el drama satírico El Cíclope.
  - `fieldOk` no siembra dentro de los teatros.
- Pendiente: traducir las obras nuevas.

### Novedades de la versión 67: fidelidad histórica de las polis, de Roma y de las provincias

Se revisaron las estelas y los personajes de Tebas, Esparta, Corinto, Argos, Mégara, Delfos, Olimpia, Mantinea, Platea y Micenas, y en el modo Roma los de la propia Roma, Etruria (Tarquinii), Hispania y la Galia. Se cotejaron con Pausanias I-VI (el texto está en `geo_out`), Tucídides, Jenofonte (Helénicas y Constitución de los lacedemonios), Estrabón, Plinio, Livio y Dion Casio LXVI 24. Lo comprobado ya estaba bien: las fechas y las distancias al 386 y al 80 cuadran.

- **Anacronismos corregidos:**
  - La tumba de Leónidas estaba «frente al teatro»; Esparta no tiene teatro de piedra en el 386. Se aclara que los juegos en su honor los cuenta Pausanias para época romana.
  - El templo de Tarquinii se llamaba «Ara de la Reina», que es un nombre medieval. Ahora es «Gran templo de Tarquinii».
  - El Palatino ya no tiene «palacio flavio en obras»: el de Rabirio es de Domiciano.
  - Las manumisiones del muro poligonal de Delfos son de después del 200 a.C.
  - Erratas: «Atena» → «Atenea»; ahora Marcial «llama» a Corduba…
- **Incendio del año 80** (Dion Casio):
  - Nueva estela `ro_incendio80` en el Campo de Marte.
  - Se menciona también en el templo de Júpiter Capitolino y en la escena del teatro de Pompeyo.
  - Los Balbos de Gades remiten al teatro de Balbo quemado.
- **Grecia:**
  - **Esparta:** el Coro y las Gimnopedias, Cinadón y la escasez de Iguales, dos reyes y cinco éforos, la moneda de hierro.
  - **Tebas:** el Heracleo con las estatuas de Alcámenes dedicadas por Trasibulo (Pausanias IX 11), las anguilas del Copais. Nuevo personaje histórico, **Ismenias** (`ismenias`, con su entrada en SRC): Áulide 396, el oro de Timócrates, su muerte en el 382.
  - **Corinto:** los muros largos y la mora destruida por Ifícrates (390), los «potros» (monedas), la fuente de Glauce.
  - **Argos:** Apolo Licio (Dánao y el lobo).
  - **Olimpia:** el gran altar de ceniza, con modelo (Pausanias V 13).
  - **Delfos:** el pórtico de los atenienses.
- **Roma y provincias:**
  - **Etruria:** la lengua etrusca, los doce pueblos y el Fanum Voltumnae, las mujeres etruscas y Tanaquil.
  - **Gades:** los Balbos.
  - **Carthago Nova:** el campo del esparto.
  - **Massilia:** los seiscientos timucos y las dotes (Estrabón IV 1.5).
- **Segunda pasada:**
  - **Mégara:** Nisea y Minoa (Tucídides III 51 y IV 66-69); las colonias (Calcedonia y Bizancio, Heródoto IV 144) y Teognis.
  - **Mantinea:** Poseidón Hipio.
  - **Tarraco:** Galba, gobernador y emperador; los vinos y el lino.
  - **Corduba:** la primera colonia (Estrabón III 2.1).
  - **Nemausus:** la puerta de Augusto.
  - **Lugdunum:** el anfiteatro de las Tres Galias, del 19 d.C.
- **Pendiente:** los textos nuevos siguen sin traducir. Para Tebas, Delfos y Arcadia no hay Pausanias VIII-X en el material: se usaron Jenofonte y fuentes conocidas.

### Novedades de la versión 66: tipos de perro antiguos
- `modelos/blender/animales.py` → `dog()` genera cinco modelos: `A_moloss`, `A_laconian`, `A_cretan`, `A_melitan` (lanudo, con cola en penacho) y `A_umbrian` (orejas largas). `A_dog` queda como el callejero. Los hocicos son elipsoides, porque los cilindros horizontales se veían negros.
- `FAUNA_INFO` tiene fichas propias, con fuentes: moloso, laconio, cretense, melitense, umbro (solo Roma), británico (solo Roma, usa el modelo del moloso) y callejero.
- Reparto en `buildFauna`:
  - moloso: guardianes y perros de pastor (blancos, según Varrón);
  - británico: el 35 % de los guardianes de Roma;
  - melitense: falderos;
  - calles: callejeros, laconios y cretenses en Atenas; callejeros, laconios y umbros en Roma;
  - cazadores por los caminos, con una pareja de laconios, cretenses o umbros.

### Novedades de la versión 65: fauna (modelos de Blender propios)
- `modelos/animales.blend`: escena nueva. No se tocó `atenas_modelos.blend`, que está guardado con Blender 5.2.
  - Se genera con el script (`modelos/blender/animales.py`; se ejecuta con `bpy` 5.0) y se exporta a `modelos/animales.glb`.
  - `construir.py` incrusta ese archivo en el marcador `@@GLB2@@` (elemento `#glb2`), y `loadModels` lo carga después del GLB principal.
  - Contiene 14 especies, cada una por piezas: `A_<especie>_body`, `_head` (pivote en el cuello), `_tail`, y `_leg_fl/fr/bl/br` o `_leg_l/r` (pivote en la cadera). Además, `A_peacock_train`/`_fan`. Los materiales llevan el papel en el nombre (coat, feather, comb, beak, horn…; ver `ROLE_C`).
- Juego:
  - `animal(sp,{c,s,extra})` monta un animal; `faunaAdd` lo coloca con un comportamiento: `wander`, `peck`, `still`, `lie`, `sit`, `follow` o `road` (burros con serones y arriero).
  - `faunaTick` lo anima: patas, cabeceo, cola del perro y el gato, la cabeza que sigue al jugador, el pavo real que abre la cola, las codornices que saltan. Los animales lejanos (a más de 190 m) se ocultan.
  - `buildFauna` (en `bootWorld`) reparte:
    - en ambos modos: perros callejeros, guardianes tumbados y falderos que siguen a su dueña, gallos y gallinas, cerdos, cabras con los rebaños y burros por los caminos;
    - en Atenas, además: comadrejas, lechuzas en la Acrópolis, la pelea de codornices del Ágora (estela `codornices`), la pelea de gallos junto al teatro (`gallos`), pavos reales de una casa rica y un mono con su dueño;
    - en Roma, además: gatos, los gansos de Juno en el Capitolio (`gansos_capitolio`), los pollos sagrados junto a la Curia (`pollos_sagrados`), el perro de la domus, pavos reales en el Palatino y un loro en tu casa;
    - en los dos modos, una culebra doméstica en tu casa, y perros y gallinas en cada destino.
  - E sobre un animal: «Observar» (`faunaTalk`) muestra un dato con fuentes (`FAUNA_INFO`). La primera vez de cada especie da +1 so (`state.fauna`).
- El HTML pasa a pesar unos 8,1 MB.

### Novedades de la versión 64: Estagira, y Aristóteles solo allí
- Mapa nuevo `estagira` (modo Atenas, Calcídica): se llega por mar desde el Pireo y tiene puerto (`seaPort`).
  - Estelas: la colonia de Andros, la Liga de Olinto y lo que vendrá con Filipo.
  - La casa de Nicómaco, con el médico atendiendo a un paciente.
  - Pescadores con redes, cabras, colmenas de barro y un olivar con recolectores.
  - Personaje `clito_estagira` (pescador, inventado) con lección sobre la Calcídica y la Liga de Olinto.
- Aristóteles niño ya no está en Atenas. `NPC_POS.aristoteles_nino` se fija en el `extra` de Estagira, y `arisSpots()` devuelve `ARIS.spots` (médico, puerto, rebaño, abejas, campo).
  - `ARIS_OBS` tiene textos nuevos para la consulta de su padre y las abejas.
  - Su `where` y las notas de `SRC` dicen que está en Estagira.

### Novedades de la versión 63: la guerra del Peloponeso (Tucídides)
- Los 4 volúmenes de Tucídides se extrajeron en carpetas aisladas. El azw3 se convirtió con la biblioteca `mobi`, dándole sustitutos mínimos para `loguru` e `imghdr`. Solo se usaron datos, comprobados en el texto.
- `buildTucGR` (llamada justo después de `buildGeoGR`) añade seis estelas:
  - `demosion_sema`: el discurso fúnebre;
  - `peste_430`;
  - `muros_largos_tuc`: la estrategia de Pericles;
  - `debate_mitilene`: la segunda trirreme;
  - `flota_sicilia`;
  - `tesoro_atenea`.
- Personaje `nicandro_sicilia` (Nicandro de Acarnas, inventado), veterano de Sicilia, junto a la Stoa Poikile. Lección sobre la guerra según Tucídides; temas: la causa más verdadera, Sicilia, Melos y el final. `nicandro` ya era el comerciante de Corinto.
- `CONVS_ATENAS` tiene cuatro conversaciones nuevas con el tema «La guerra»: en el Cerámico (la peste), en el Pireo (la flota de Sicilia), en la Pnyx (Mitilene) y en el mercado (Decelia y el asedio).

### Novedades de la versión 62: Aristóteles niño
- `ARIS_NPC` (id `aristoteles_nino`, escala 0,66) es un personaje del modo Atenas que se considera histórico. Hay que tener en cuenta que es una licencia: nació en el 384, y está señalado en `SRC`.
- `arisTick` lo cambia de sitio cada 75 s, siempre que el jugador esté a más de 60 m y no esté en un diálogo. `arisMove` elige un sitio entre el alfarero, las yuntas, los campesinos, los rebaños, los caminantes del Ágora y el capitán del Pireo, y lo pone mirando hacia lo que observa.
- Su presentación (`intro`, que se calcula en el momento) cambia según lo que mira (`ARIS_OBS`): la cocción en tres fases, cuernos y dientes, ovejas y cabras, el barbecho, el «animal político», o los peces y el pulpo.
- Sus temas anticipan su método empírico; también hay lección y pregunta.

### Novedades de la versión 61: Asia Menor, Hispania y la Galia
- **Modo Atenas** (en `ISLANDS`, detrás de `GREECE_DESTS`; red `asia`, con centro en Éfeso):
  - Éfeso, Mileto y Halicarnaso: por mar desde el Pireo, con puerto (`seaPort`) y arriero.
  - Sardes: por tierra desde Éfeso.
  - Cada mapa está en `SIMPLE_GR` y tiene un personaje (`ASIA_NPCS`, metido en NPCS y LESSONS al cargar) con lección, temas, pregunta y fuentes. Son Glauce (melisa del Artemision), Areto (cartógrafo de Mileto), Ysaldomo (intérprete cario) y Bagadates (escriba del sátrapa).
  - Monumentos y lugares: Artemision gigante; leones del puerto de Mileto; fuente Salmacis; en Sardes, el Pactolo (`addRiver`), el palacio del sátrapa, el paraíso, los túmulos lidios y la estela de la lectura de la Paz del Rey.
- **Modo Roma** (en `ROMA_DESTS`):
  - Hispania: Gades y Carthago Nova (por mar); Corduba y Las Médulas (por tierra desde Tarraco).
  - Galia (red `gal`, con centro en Massilia): Massilia (por mar); Nemausus, Lugdunum y Alesia (por tierra).
  - Monumentos y lugares: piletas de garum en Gades; laguna y teatro en Carthago Nova; el Betis y su puente en Corduba; picos rojos (`tint`) y canal en Las Médulas; puente del Gard (`aqueductBridge`) sobre el Gardon; el Ródano, el Arar y el altar de las Tres Galias en Lugdunum; doble línea de empalizadas en Alesia.
  - Personajes en `ROMA_DEST_NPCS`; fuentes en `ROMA_DEST_SRC`. El salador de Gades es `himilcon_gades`, porque `himilcon` ya era el comerciante de Cartago.
- `defineSimple` admite tres opciones nuevas: `arr` (punto de llegada), `lake` y `tint`.
- `greekArrive` usa `PORTS[id+'_n']` en los mapas que también tienen puerto.
- `landDests` usa un centro distinto para cada red: hisp → Tarraco, gal → Massilia, asia → Éfeso.
- Los teatros de provincias deben llevar `noPlays`.

### Novedades de la versión 60: hermas completas
- `herm()` añade el falo esquemático, del mismo mármol y a media altura del pilar, como en las hermas reales (la estela «Hermas» ya lo explicaba).

### Novedades de la versión 59: brillo aguamarina de las Musas
- `divineFigure` admite un color de piel distinto del halo (`skinCol`).
- Las Musas tienen el halo aguamarina (#7fffd4, más intenso y algo mayor) y la piel con un brillo aguamarina suave (#a6eedc). Los dioses siguen en dorado y Mnemósine, en azul.

### Novedades de la versión 58: vestuario (Th. Hope, Costumes of the Greeks and Romans)
- El epub se extrajo en una carpeta aislada y solo se usaron datos.
- `personMat` admite tres opciones nuevas en el sombreado de la tela:
  - `clavus` ('lati'/'angusti'): franjas púrpura (`PURPURA`) en la túnica;
  - `praet`: borde púrpura de la toga pretexta, en diagonal sobre el pecho y en el bajo; solo se aplica en `drape` con toga;
  - `pat` ('spots'/'stars', color `patC`): estampado en los vestidos.
- `dressExtras` añade la clámide (capa abierta con fíbula dorada en el hombro derecho; lleva un atributo de color porque el material usa colores por vértice) y el pétaso (sombrero de fieltro sin alas; `petasos:'head'` o `'back'`, colgado a la espalda).
- `dressLook(look,title)` viste a los personajes con nombre según su oficio:
  - Atenas: viajeros, mensajeros, jinetes, pastores y arrieros llevan clámide y pétaso; algunas mujeres llevan estampado.
  - Roma: magistrados y sacerdotes llevan pretexta y laticlavio; los senadores, laticlavio; caballeros, procuradores y prefectos, angusticlavio; la toga es de color natural.
- Caminantes:
  - Atenas: en los caminos, la mitad de los hombres llevan clámide y pétaso, y un tercio de las mujeres, vestido estampado.
  - Roma: el 8 % de las togas son pretextas, otro 12 % lleva laticlavio y el 6 % de las túnicas cortas, angusticlavio.

### Novedades de la versión 57: ríos excavados y navegables, suelo igual a la malla, andar natural
- **Ríos.** `addRiver(pts,w,opt)` registra cada río en `CARVE` (rejilla de 24 m) y lo excava.
  - `carveH` actúa en `terrainH0` en el mapa de Atenas y en `islandBase` en los destinos. Perfil: lecho, orillas con pendiente 0,55 y nivel de agua `L` que siempre baja (mínimo acumulado de la orilla más baja de cada sección). El río se corta si el cauce queda más de 10 m por debajo.
  - Si la malla del destino ya existe, `recarveIsland` la excava y la pinta de barro.
  - `riverRibbon` llama ahora a `addRiver`, así que el Eurotas, el Escamandro, el Ofis, el Alfeo y los ríos de Roma están excavados. En Mantinea el Ofis queda bajo la explanada de la ciudad.
  - Los ríos de Atenas (`defineRiversGR`) se registran antes de `buildTerrain`, con coordenadas fijas.
  - El Eurotas ya no tiene paredes invisibles.
  - `floorAt` incluye `riverWater`: en lo hondo el suelo es el agua −1,25 m (se nada con la cabeza fuera). `inWaterK` frena al jugador en el agua.
  - `treesGLB` no planta árboles en el agua.
- **Barcas.** Los ríos de 16 m o más, el Cefiso y el Pamiso tienen embarcadero y barca (`buildDock`). `boatEnter`/`boatTick`/`boatExit`: W/S reman en la dirección en la que se mira, A/D llevan hacia una orilla, E baja a tierra. El bucle principal usa `BOAT.y` como suelo.
- **Suelo igual a la malla.** `buildIslandMesh` guarda la rejilla (`gridSet`), e `islandH` la interpola con los mismos triángulos (`gridH`). En Cartago la diferencia medida es 0,00 m. Además, la ciudad baja de Cartago ya no se solapa con la Byrsa.
- **Andar.**
  - `personLegs` parte `P_feet` y `P_legs` en izquierda y derecha (`splitGeo`) con la articulación en la cadera (`HIP_Y`), en `children[0]`.
  - `personWalk(g,fase,amp)` mueve piernas y brazos en contrafase y balancea un poco el cuerpo. La zancada es menor con ropa larga (`legAmp` 0,15 frente a 0,42).
  - La fase avanza con la distancia recorrida. Se aplica a los caminantes, al avatar en tercera persona y a los jugadores en línea.
- Accesibilidad: 264 objetivos en Atenas y 205 en Roma.

### Novedades de la versión 56: ríos y geografía (Pausanias I-VI y el Penguin Historical Atlas)
- Las fuentes se extrajeron en carpetas aisladas: Pausanias desde los epub; el atlas, que es un PDF escaneado sin texto, se consultó por sus páginas de mapas (Esparta y Tebas, 396-362).
- Atenas (`defineRiversGR`, antes de `buildTrees`):
  - `traceRiver` traza el Iliso (del Himeto al Falero, al sur del Liceo y junto al Olimpieion) y el Cefiso (de la Academia al mar) buscando el fondo de los valles y sin entrar en las murallas.
  - `GRIV.grid` (`nearRiver`) impide que haya cultivos, campos (`fieldOk`) o árboles sueltos en las orillas.
  - El Erídano va por el Cerámico (`polyPts` + `outsideWalls`).
  - `buildGeoGR` (después de `buildSocial`) dibuja el lecho y el agua (`ribbon`), las cañas y los plátanos (`riverBanks`) y las estelas `iliso`, `eridano` y `cefiso`.
- Destinos:
  - Olimpia: el Cladeo y estelas del `cladeo`, el `alfeo` (Aretusa, el monte Tipeo) y el `cronio` (los Básilas).
  - Argos: el Ínaco, con su cauce casi seco (`inaco`).
  - Itome: la fuente Clepsidra con su estela (`clepsidra`) y el Pamiso con la suya (`pamiso`).
  - Corinto: la estela `lequeo` en la orilla norte (Lequeo y Céncreas).
- El Eurotas, el Escamandro, el Ofis y el Alfeo ya existían como `riverRibbon`.
- La prueba de accesibilidad pasa: 264 objetivos.

### Novedades de la versión 55: árboles nuevos, cultivos con estaciones y vida en el campo
- `betterTrees()` se llama al cargar el GLB y sustituye `T_olive_*`, `T_cypress`, `T_pine_*`, `T_plane_*` y `T_bush` por geometría generada por código, con los mismos papeles (bark/foliage), así que `treesGLB` y `placeModules` no cambian.
  - Funciones: `blobGeo`, que crea masas de copa deformadas con ruido; `limbGeo`, que crea ramas torcidas y curvadas; y `mergeG`, que fusiona las piezas.
  - Olivo: tronco retorcido con tres ramas y copa en racimos. Ciprés: llama hecha con un torno. Pino piñonero: tronco alto inclinado y copa plana. Plátano: copa amplia.
- `buildCrops` se llama junto a `buildCountryside` en Atenas (INNER) y en Roma.
  - En las parcelas de tipo 1 (cereal) y 2 (hortalizas/legumbres) se colocan matas de tres planos cruzados con textura de tallos (`cropTex`, alphaTest). Los planos van duplicados con la normal hacia arriba en lugar de `DoubleSide`, para evitar caras negras. El shader las mece con el viento (uniforme `CROP.t`).
  - En las de tipo 3 hay surcos (caballones triangulares).
  - `cropSeason`: en primavera y verano se ven las matas altas, verdes o doradas; en otoño y en invierno, las bajas (rastrojo o brotes). Se alternan con `far` de sus entradas en CHUNKS (−1 las oculta).
- `buildVida`:
  - hasta 10 yuntas de bueyes con arado y arador, que recorren los surcos;
  - 16 campesinos trabajando en los cultivos;
  - 12 rebaños de 6 a 11 ovejas (`A_sheep`) con pastor, que pastan y se mueven con las patas animadas.
- `buildBirds`: cuatro bandadas de siete pájaros que vuelan en círculo cerca del jugador y lo siguen. Todo se anima en `vidaTick`, solo cerca del jugador.
- En el renderizado por software de las pruebas, la versión nueva es entre un 15 % y un 18 % más lenta. Los cultivos solo se dibujan a menos de 320 m.

### Novedades de la versión 54: barco propio y viaje a la Luna
- `buildPort` guarda la geometría de cada muelle en `PIERS[key]`. En el muelle principal (`PIERS.atenas`, que también existe en Roma) están:
  - el carpintero de ribera: Fanodemo en Atenas, Gayo Fabio Velox en Roma, ambos inventados;
  - un amarre con poste («Tu barco»);
  - un barco que solo es visible cuando es tuyo.
- Estado en `state.barco`. `st`: 0 nada; 1 adelanto de 150 pagado; 2 materiales entregados, a la espera de 3 días; 3 barco propio con nombre (`name`).
- Materiales (`BARCO.mats`, 20 monedas cada uno):
  - Atenas: madera de Pela, bronce de Calcis y velas del diolkos de Corinto.
  - Roma: madera de Genua, pez del estrecho de Regium y lino de Tarraco.
- Con barco propio, `fareOf` devuelve 0 en los viajes por mar.
- Desde el amarre, «Navegar más allá de las Columnas de Hércules» abre `moonVoyage`: cuatro pantallas narradas y llegada a la Luna (`buildMoon`, mapa perezoso en X=ISLANDS[0].x, Z=+15000, Y=3200).
  - En la Luna: cúpula oscura con estrellas, la Tierra en el cielo, cráteres, el palacio de cristal de Endimión, el espejo del pozo, tres hipogipos y selenitas.
  - Personajes: Luciano (con nota de anacronismo), Endimión (la guerra con Faetón) y un selenita (costumbres).
  - Volver: una pantalla narrada (la ballena) y llegada al muelle.
  - La primera visita da +5 kl y +3 so (`state.luna`).
- `regionName`/`checkZone` reconocen la Luna antes que la casa (Y 3200 > 2400). En el modo `tour`, Intro pulsa el botón `.nx` de `#tourSea`, que también usa la Luna.
- Panel del profesorado: destinos «La Luna de Luciano» y el carpintero, y atajo «Barco propio».

### Novedades de la versión 53: rutas de la Odisea y de la Eneida
- `TOUR_A`: Cleónimo, rapsoda homérida inventado, junto a la escuela de letras. `TOUR_R`: Sexto Cornelio, gramático inventado, junto a la escuela del gramático. La primera vez la ruta cuesta 30 monedas y da +4 so y +1 kl. Repetirla es gratis. Se guarda en `state.tours`.
- Paradas con `at` (`stAnchor`): el jugador y el guía se colocan en el punto más llano alrededor (`tourNext`) y se abre un diálogo. Paradas sin `at`: pantalla de mar narrada (`#tourSea`, ui `tour`; Intro o Espacio para seguir).
  - Odisea: Troya, cinco tramos de mar, Delos (la palmera de Nausícaa), Ítaca, Creta (las mentiras cretenses) y Esparta (el Menelaion).
  - Eneida: Troya, el Egeo, el estrecho de Regium, la tempestad, la Byrsa de Cartago, Cumas (tumba de Virgilio), el Lacio y el Lupercal.
- Al terminar o abandonar la ruta, se vuelve al punto de partida. «Quedarme aquí» deja al jugador en la parada.
- Fallo conocido en Cartago: en el borde de la zona allanada de la ciudad (`I.town`), el relieve visible no coincide con `floorAt`. La parada de Dido se ha llevado al foro de la Byrsa, que es llano.

### Novedades de la versión 52: nombre y sexo del personaje
- Al empezar una partida sin `state.pj`, `pjDlg` pide el nombre y si eres hombre o mujer, y lo guarda en `state.pj={name,g:'m'|'f'}`. El tutorial empieza después. El panel del profesorado tiene un atajo «Cambiar de personaje».
- El avatar se adapta: con `pjFem()`, `playerLook` da una figura femenina y el jinete pasa a llevar `P_hair_f` (`pjAvatar`).
- Primer encuentro con un personaje: «Te presentas: “Me llamo …”». Si eres mujer en Atenas, a veces te miran con curiosidad. En los encuentros siguientes, `pjGreet` saluda con tu nombre.
- Un `MutationObserver` sobre `#dBody` y `#dOpts` (`pjWalk`/`pjText`) adapta los textos:
  - los vocativos («, forastero.», «¡amigo!»…) pasan a femenino o, si ese personaje ya te conoce (`dlg.known`), se sustituyen por tu nombre;
  - pasan a femenino concordancias como «Bienvenido», «Eres meteco» o «Ya eres un iniciado».
  - Es una adaptación por patrones: algún texto puede escaparse.

### Novedades de la versión 51: Haloa, Misterios de Dioniso y panel del profesorado
- `FESTS_ATENAS` tiene dos fiestas nuevas:
  - **Haloa**, en el Eleusinion, con la sacerdotisa Timarete: banquete de mujeres, Yambe e Icario, y la prohibición del sacrificio de sangre según [Dem.] 59.116.
  - **Misterios de Dioniso**, una iniciación báquica privada de noche en el Cerámico, con Fanóstrata: el likno, «escapé del mal…», las laminillas de oro y Platón, *Fedón* 69c.
- Saturnales y Lupercales ya existían en `FESTS_ROMA`.
- **Panel del profesorado** (`profeOpen`): se abre con la tecla º (Backquote) y la clave «mentor», sin distinguir mayúsculas. La clave queda guardada en localStorage (`nostos-profe`) y figura en la Guía, en «Para el profesorado».
  - Buscador sin tildes de regiones (PORTS), lugares, personas, Musas, Mnemósine, el sendero, el Olimpo, el interior de la casa, Formión/Afranio y los carreteros. Intro o clic para ir (`profeGo`).
  - Atajos: amanecer, mediodía, noche, estación siguiente, próxima fiesta, +500 monedas, caballo, alas, llave del Olimpo y casa.

### Novedades de la versión 50: casa propia
- Un forastero no podía tener casa:
  - **Atenas.** Formión, el esclavo de confianza de Pasión, está junto a su mesa. Explica que un meteco necesita la énktesis, que se concede por decreto de la Asamblea. Requisitos: un amigo con «Confianza» (40 puntos o más) que proponga el decreto y una donación (epídosis) de 150 óbolos para las murallas. Hay que esperar 2 días.
  - **Roma.** Sexto Afranio, argentario inventado, cerca del Foro. Hace falta la ciudadanía, que concede el emperador a petición de un patrono. Se pagan 150 sestercios a los escribas y se esperan 3 días. Al obtenerla, el jugador toma el nombre de familia de Flavio.
  - En ambos casos, la casa cuesta 400 monedas. El estado se guarda en `state.casa` (`st`: 0 sin trámite, 1 en espera, 2 con permiso, 3 propietario).
- La puerta está junto al agente (`CASA.door`). El interior (`buildCasaInterior`) está en el cielo, en X=ISLANDS[0].x, Z=+9000, Y=2400, rodeado de un barrio de bloques. Al llegar a esa altura, `regionName`/`checkZone` muestran «Tu casa».
  - Atenas: patio con altar de Zeus Herkeios, hogar, dormitorio, almacén, telar, recuerdos y andrón.
  - Roma: atrio con impluvio y larario, cocina, cubículo, despensa, escritorio, recuerdos y triclinio.
- Acciones (`hogarAct`):
  - dormir hasta el alba;
  - ofrenda diaria (+1 eu);
  - comer, con un texto sobre la dieta;
  - banquete por 20 monedas (+2 kl, +1 lo y +3 de afinidad con el mejor amigo);
  - recuerdos, con el resumen de la partida.

### Novedades de la versión 49: estaciones, las Horas y título según la región
- Calendario (`calNow`): cada 5 días de juego pasa un mes y cada 15 cambia la estación. La partida empieza en abril (Muniquión en Atenas, Aprilis en Roma). El año avanza en enero: 386→385 a.C. en Atenas y 80→81 d.C. en Roma. El calendario del diario muestra el mes y la estación.
- `applySeason` tiñe el follaje, las viñas y el terreno (`TERR_MATS`). El efecto es suave, porque olivos y cipreses son de hoja perenne. En verano el campo amarillea y en invierno reverdece con las lluvias.
- La primera vez que cambia la estación aparece Filis (Atenas, vendedora de coronas) o Aulo (Roma, pintor de frescos) y explica las Horas: Hesíodo, Ilíada V, Talo y Carpo, Ovidio, Horacio IV 7. Al escuchar todos los temas se gana +3 en eu y +2 en so. Estado en `state.horas`.
- El título de arriba a la izquierda (`hudTitleTick`) muestra la región actual (`islandOf`, o El Olimpo), la estación y el año. En modo Historia se añade « · Historia» (`storyHud`).

### Novedades de la versión 48: las Musas, Mnemósine y el Olimpo; la estatua de Mégara
- Zeus y Júpiter ya no aparecen entre los dioses del mundo (`buildGods` los quita de `GODS`).
- Nueve Musas por modo (`MUSAS_ATENAS`, `MUSAS_ROMA`), cada una en el lugar que mejor le encaja. Su examen (`museExam`) exige haber recibido al menos dos lecciones de su lista `pre`, se puede intentar una vez al día, tiene cuatro preguntas y se aprueba con tres. Al aprobar, se obtiene el don (`state.musas.dons`) y +5 en la cualidad de la Musa.
- Con los nueve dones, Mnemósine (fuente Dirce en Tebas; Porta Capena en Roma) entrega la llave (`state.olyKey`). La puerta del Olimpo (llanura de Larisa; templo de Júpiter Capitolino) sube al palacio flotante (`buildOlympus`, Y=1600). Allí Zeus o Júpiter conversa y da su bendición (+6 en todas las cualidades y 20 monedas). Al volver se usa el cartel del fondo.
- `checkZone` muestra «El Olimpo» cuando el jugador está en el palacio.
- Mégara: dentro del Olimpieion está la estatua inacabada de Teocosmo, con el rostro de oro y marfil y el cuerpo de arcilla y yeso. Detrás del templo hay troncos a medio desbastar (Pausanias I 40.4).

### Novedades de la versión 47: nombre del caballo y carreteros
- **Nombre del caballo** (`hz().name`, `horseName`, `horseNameDlg`):
  - Se le pone nombre al recibirlo, y después se puede cambiar hablando con el criador o con el auriga.
  - El nombre aparece en los mensajes y en la barra mientras se cabalga. Por defecto se llama Céfiro en Atenas y Rayo en Roma.
- **Carreteros** (`CARTERS`, `buildCarters`, `carterTalk`, `cartRide`):
  - Hay uno por cada salida de cada mapa (45 en Grecia y 40 en Roma). En los destinos esperan al inicio del camino de la puerta; en Atenas y Roma, a un 30 % del trayecto entre el centro y la puerta.
  - Por 1 óbolo o 2–3 sestercios por kilómetro te llevan junto a la puerta hacia el mapa vecino. El viaje cuesta una hora de juego.
  - No se ponen si la puerta ya está a menos de 120 m.

### Novedades de la versión 46: conversaciones por la calle
- **Conversaciones** (`CONVS_ATENAS` con 18 y `CONVS_ROMA` con 14; `buildConvs`, `convTick`): grupos de dos o tres personas charlan cerca del lugar que corresponde a su tema (mercado, Pnyx, teatro, puertos, termas, Foro…).
- Al acercarse a menos de 8 m, la conversación aparece abajo, frase a frase y con el nombre de quien habla (`#conv`). El jugador no puede intervenir.
- Un bocadillo «…» sobre el grupo indica desde lejos que están hablando, y quien habla mueve el brazo.
- Escuchar una conversación entera la primera vez da +1 de sabiduría (`state.convs`).

### Novedades de la versión 45: dos admiradores cómicos
- **Platonákis** (Atenas, `FAN_PLATON`, en la Academia junto a Platón) y **Marcelo Aurelio** (Roma, `FAN_MARCO`, panadero estoico junto a Epicteto) son personajes inventados que hacen de alivio cómico.
- Tienen lección, pregunta y fuentes. El anacronismo de Marcelo es el chiste: Marco Aurelio aún no ha nacido en el 80 y él dice verlo en sueños.
- `fanLine()` añade una frase especial al saludo si el jugador es discípulo de Platón, Epicteto, Musonio o Dion; `openDialog` la muestra bajo la presentación.

### Novedades de la versión 44: las mujeres griegas
- **Fuente:** *Desperta Ferro Arqueología e Historia* n.º 11, *La mujer en Grecia* (2017), aportado por el usuario. Todo está redactado de nuevo y la revista se cita como referencia moderna.
- **Ensayo nuevo en la biblioteca** (`mujeres2`, «Mujeres griegas: leyes, ritos y Esparta»): ciudadanía (`politides`), boda y dote, las formas de divorcio, la epiclera frente a Esparta y Gortina, las espartanas, las sacerdotisas (Lisímaca, la llave, la *ololygé*), el luto y sus leyes, y heteras y *pornai*. Completa el ensayo `mujeres` sin repetirlo.
- **Temas nuevos de conversación** (en «Cuéntame más», objeto `MORE`):
  - Teano: la duración del sacerdocio y el sacrificio.
  - Mirrina: la edad de casarse y el divorcio.
  - Nicareta: cómo se acuerda una boda y los regalos de boda.
  - Glicera: qué aprenden las niñas.
  - Cinisca: Gorgo y la herencia de las espartanas.
- **Curiosidades nuevas:**
  - En estelas: Lisímaca, la sacerdotisa Crisis de Argos, las leyes contra el llanto, las carreras en honor de Helena y la dedicación de Nicandra de Naxos.
  - Al amanecer: las leyes de Gortina, el epínetro y el *sakkós*.

### Novedades de la versión 43: fiestas y ritos
- **Calendario de fiestas** (`FESTS_ATENAS`, `FESTS_ROMA`):
  - Hay 19 fiestas en Grecia y 25 en Roma (los días de mercado, la inauguración, la naumaquia y las carreras siguen siendo acontecimientos aparte).
  - Además de las grandes fiestas cívicas, incluye ritos extraños o mistéricos:
    - **Grecia:** Panateneas, Misterios de Eleusis, Tesmoforias, Pianepsias, Apaturias, Leneas, Antesterias, Targelias, Plinterias, Bufonias, Arreforias, Adonias, Braurionias, las tíades del Parnaso, la iniciación órfica, Cronias, Diasias y, en Esparta, Carneas y Jacintias.
    - **Roma:** Saturnales, Lupercales, Parilias, Vestalia, Matronalia, Liberalia, Floralia, Lemurias, Compitalia, Juegos Romanos, Navigium Isidis, Mercuralia, Caballo de Octubre, *Mundus patet*, ritos de Baco (con el escándalo del 186 a.C.), Argeos, Bona Dea, Cerialia, Parentalia, Robigalia, Terminalia, Fontinalia y Regifugium.
- **Cómo funciona**:
  - El año religioso va condensado: los días pares libres de otro acontecimiento se celebra la siguiente fiesta del ciclo (`festOfDay`, `baseEvent`, `festNextDay`).
  - `todayEvent` devuelve la fiesta como si fuera un acontecimiento (`festEvent`), y `evCrowd` pone la multitud en su lugar y un oficiante (`festSpawn`, `FEST_ACT`).
  - El oficiante explica la fiesta y dos temas, y propone participar en el rito con una pregunta (`festDialog`). Si se acierta, da +3 de piedad, +1 de fama y 2 monedas, y queda anotado en `state.fest`.
- **Diario**: hay una pestaña nueva, **Fiestas** (`festsHTML`), con el mes real, el dios, el próximo día de celebración en el juego y las fuentes antiguas de las fiestas ya celebradas. La Guía las explica.

### Novedades de la versión 42: tutorial y barra más limpia
- **Tutorial de los primeros segundos** (`TUT`, `TUT_STEPS`, `tutStart`, `tutTick`, `tutEnd`):
  - Aparece la primera vez que se entra en cualquier modo; se guarda en `state.tut`.
  - Tiene cinco pasos que avanzan cuando el jugador hace de verdad la acción: mirar alrededor, caminar unos metros, fijarse 6 segundos en el objetivo y el rombo de la brújula, hablar con alguien (cualquier interacción salvo leer una estela) y abrir el diario.
  - Al abrir el diario, este muestra la pestaña Guía y el tutorial termina.
  - Se puede saltar.
- **Barra de estadísticas reducida**:
  - Solo muestra las monedas y un único «Progreso N %», que reúne lecciones, lugares, mitos y favores. Al pasar el ratón aparece el detalle, y al pulsarlo se abre la Ficha.
  - El nivel del caballo solo aparece mientras se cabalga.
  - Los contadores antiguos (`sLessons`, `sPlaces`, `sMyths`, `sGods`) siguen existiendo, pero ocultos.

### Novedades de la versión 41: más maestros y revisión como alumno
- **Cuatro maestros más** (`MASTERS`, en `masters2`):

  | Maestro | Época | Rivales |
  |---|---|---|
  | Epicteto | Roma | Dion, Marcial |
  | Frontino | Roma | el augur, Rabirio |
  | Ifícrates | Atenas | Cabrias, el enviado espartano |
  | Euclides de Mégara | Atenas | Isócrates, Eutidemo |

- **Revisión de mapeado** (pruebas en `scratchpad/t_reach.js` y `t_overlap.js`):
  - Se comprobó que todos los personajes, estelas y esferas de las dos épocas (253 en Atenas y 204 en Roma) son alcanzables a pie y tienen sitio delante. No había ninguno encerrado.
  - Las casas de los pueblos de destino se solapaban hasta 8 m (Atenas) y las domus romanas hasta 19 m. Ahora `courtyardHouse` y `destHouses` desplazan o descartan cualquier casa que caiga encima de otra. Solo quedan casas adosadas de la ciudad, con menos de 2 m de contacto.
- **Mejoras de claridad**:
  - Pantalla de inicio:
    - Los tres modos tienen el mismo estilo y Historia aparece como «Recomendado para empezar».
    - Cada modo tiene una descripción.
    - Los controles están al día: el caballo se consigue con una misión, y se explican G, X, C, F e Intro.
    - Intro ya no arranca el modo Libre sin querer.
  - Nueva pestaña **Guía** en el diario (`guideHTML`), con todos los sistemas del juego en pocas líneas.
  - Diálogos: cuando hay seis opciones o más se muestran en dos columnas, y el texto ya no queda tapado.

### Novedades de la versión 40: discípulos y rivalidades
- **Maestros** (`MASTERS`, `discMenu`, `state.disc`). Atenas tiene cuatro y Roma tres:

  | Maestro | Época | Rivales |
  |---|---|---|
  | Platón | Atenas | Isócrates, Antístenes, Aristipo |
  | Isócrates | Atenas | Platón, Alcidamante |
  | Antístenes | Atenas | Platón, Aristipo |
  | Aristipo | Atenas | Antístenes, Platón |
  | Musonio Rufo | Roma | Dion de Prusa, Quintiliano |
  | Quintiliano | Roma | Dion de Prusa, Musonio |
  | Dion de Prusa | Roma | Musonio, Quintiliano |

- **Cómo se entra:** hay que haber superado su lección, tener nivel en su cualidad y, si está entre las amistades, llegar a Confianza (afinidad 40).
- **La formación:**
  - Consta de una prueba de admisión y cuatro lecciones. Cada una tiene un encargo (`task`: superar una lección, leer una estela, hablar con alguien o llegar a un nivel de cualidad) y termina con una pregunta sobre la doctrina.
  - Hay una sola lección al día, y solo se puede tener un maestro a la vez.
  - Se puede abandonar al maestro, pero baja mucho la afinidad con él.
  - Al terminar, se obtiene el título de discípulo formado y un gran impulso a las cualidades.
- **Rivalidades** (`rivalOf`, `discRivals`, `rivalTaunt`, `debateMenu`). Si eres o fuiste discípulo de alguien, sus rivales:
  - pierden 15 de afinidad contigo;
  - te lanzan una pulla al saludarte;
  - exigen un nivel más para su amistad (`fNeed`);
  - nunca te aceptan como discípulo;
  - te retan una vez a debatir. Si ganas el debate con la doctrina de tu maestro, ganas palabra, fama y algo de su respeto; si lo pierdes, baja la afinidad.
- La ficha del diario muestra las escuelas, tu estado y el encargo en curso.

### Novedades de la versión 39: cualidades del personaje y amistades
- **Cinco cualidades** (`QUAL`, `state.qual`), con diez niveles cada una (`QLV`, `qLv`, `qAdd`). Atenas usa los nombres griegos y Roma los latinos:

  | Atenas | Roma | Qué mide |
  |---|---|---|
  | Sophía | Sapientia | Saber |
  | Lógos | Eloquentia | Palabra |
  | Areté | Virtus | Cuerpo y valor |
  | Eusébeia | Pietas | Piedad |
  | Kléos | Fama | Renombre |

- **Cómo suben**:
  - Conocer a un personaje da +1 a su cualidad y +1 a la fama. La cualidad de cada personaje la decide `npcQual`, según su categoría y la lista `Q_AR`.
  - Superar su lección da +2 a su cualidad y +1 a la fama.
  - Las estelas, las curiosidades y los mitos dan sabiduría.
  - Los sueños dan piedad y sabiduría; los dioses dan piedad.
  - Hacer de jurado da palabra.
  - Correr y cabalgar dan areté (`qualTick`), igual que subir de nivel el caballo y conseguir las alas.
  - Los capítulos de la Historia dan fama.
- **Efectos**:
  - La sabiduría da monedas extra en las lecciones.
  - La areté hace correr más deprisa.
  - La piedad da una moneda más con los dioses y los sueños.
  - Además, todas abren las amistades.
- **Ficha** en el diario (`qualHTML`): muestra las cualidades con su barra y las amistades.
- **Amistades** (`FRIENDS`, `friendMenu`, `state.friends`):
  - Hay 8 personalidades por época, con 5 encuentros cada una. Cada encuentro cuenta algo nuevo de su vida y de su saber y termina con una pregunta.
  - Una buena respuesta da +20 de afinidad y una torpe, +4, sin avanzar.
  - Cuesta subir: solo hay un encuentro al día por persona, hay que haber superado antes su lección, y cada encuentro exige más nivel en la cualidad de esa persona, en la fama y en una segunda cualidad (`fNeed`).
  - Al llegar a 100 se alcanza la philía o amicitia, que da un regalo y un gran impulso a las cualidades.

### Novedades de la versión 38: Nóstos, modo Historia, juego en línea, caballo con niveles y alas de Dédalo
- **Nombre:** el juego se llama ahora **Nóstos** (νόστος, «el regreso a casa»), en el selector de época y en el título de la pestaña.
- **Tres formas de jugar** en la pantalla de inicio de cada época: **Historia** (`startStory`), **Libre** (la de siempre) y **Libre en línea** (`netJoin`).
- **Modo Historia** (`STORY_ATENAS`, `STORY_ROMA`; motor en `storyResume`, `playScene`, `storyHook`, `storyTick`):
  - Son diez capítulos por época, cada uno sobre un ámbito.
  - Atenas, «La lechuza de bronce»: un padre dado por muerto en la guerra de Corinto.
  - Roma, «La tablilla de Tercia»: una hermana perdida tras el Vesubio.
  - Cada paso espera un gesto: hablar con un personaje (`npc`), con un actor propio de la historia (`actor`), leer una estela (`sign`), llegar a un sitio (`go`) o soñar una esfera (`dream`).
  - Las escenas admiten preguntas (`ask`) y elecciones (`choose`).
  - Se guarda aparte (`SAVE_KEY` + `-historia`).
  - En el juego, G hace que te lleven al objetivo y el diario (J) muestra los capítulos.
- **Libre en línea**:
  - Usa la capacidad `room`: hay salas con código (`mc-<época>-<código>`) y un máximo de 15 jugadores.
  - Cada jugador publica su presencia (nombre, color y posición) y se pinta como avatar (`netAvatar`).
  - El chat va por el tema `chat`, abierto a participantes (`capabilities: {room:{topics:{chat:'interact'}}}`); Intro abre el chat.
  - Solo funciona en claude.ai y con la página compartida.
- **Caballo**:
  - Ya no lo tienes al principio.
  - Te lo da Eudico de Larisa (Atenas) o el auriga Félix (Roma) si le traes una yegua escapada (`horseQuest`, `mareShow`).
  - Al cabalgar aparecen esferas doradas cada ~60 m (`horseTick`, `HORBS`). Dan experiencia, y cada nivel suma +2 % de velocidad (`horseMul`) y algo más de salto (`horseJump`).
  - Se guarda en `state.horse`.
- **Dédalo y las alas de cera** (solo en Atenas, `buildDaedalus`, `daedalusTalk`):
  - Dédalo está en el rincón noroeste del laberinto del sueño de Cnosos y pide siete plumas repartidas por el palacio.
  - Con las alas, X las despliega, Espacio sube, C baja y Shift vuela deprisa (`FLY`, `flyMove`).
  - Por encima de 125 m la cera se funde y hay que esperar 30 s, como le pasó a Ícaro.
  - Se guarda en `state.wings`.

### Novedades de la versión 37: los mapas nuevos con vida y el gabinete de curiosidades
- **Personajes en los 8 mapas de paso** (opción `npc` de `SIMPLE_GR`/`SIMPLE_RO`; `buildSimple` los coloca junto a la llegada): Tisandro (penesta, Larisa), Teodoto (pintor en Pela), Antis (peleíade, Dodona), Laódoco (cazador, Calidón), Jenias (pescador de Hélice, Egio), Damón (hilota, Itome), Lisímaco (broncista, Calcis) y Melanto (barquero, Regium). Todos inventados, con fuentes en `SRC` / `ROMA_DEST_SRC`.
- **8 esferas de sueño nuevas** junto a la estela de cada mapa: lápitas y centauros, Perdicas y el sol, el diluvio de Deucalión, la cacería de Calidón, los jonios dejan Acaya, la rebelión del Itome (histórica), Ifigenia en Áulide y la fundación de Regio (Roma).
- **Gabinete de curiosidades** (`CURIOS`, unas 100): anécdotas antiguas seleccionadas a partir de J. C. McKeown, *Gabinete de curiosidades griegas* (2014), redactadas de nuevo y con su fuente antigua. Las que tienen `at` aparecen en un recuadro al leer esa estela; las de `m` (a = Atenas, r = Roma, b = ambas) se desbloquean una cada amanecer (`newDay` → `curioDaily`). Nueva pestaña «Curiosidades» en el diario; se guardan en `state.curios`.
- Las curiosidades de Atenas evitan hechos posteriores al 386. No se tradujeron (traducciones en pausa).

### Novedades de la versión 35: partidas guardadas
- El progreso sigue guardándose solo en el navegador (`save`, `SAVE_KEY`), y ahora también la posición, la orientación y la hora (`state.pos`), cada 20 s y al cerrar la página; al entrar se vuelve adonde se dejó.
- **Guardar partida / Cargar partida** (botones en el diario y «Cargar partida» en la pantalla de inicio; `exportSave`, `importSave`, `loadSaveText`): se descarga un archivo .json o se copia el texto, y se carga desde un archivo o pegando el texto. El archivo dice su época (`modo`) y al cargarlo se abre esa época.

### Novedades de la versión 34: Grecia e Italia a pie
- **Caminos entre mapas** (`WORLD_LINKS`, `defineGates`, `buildGates`, `gatesTick`, `gateTravel`): cada mapa (la ciudad de partida y cada destino de tierra) se une a sus vecinos reales. La puerta está en el borde del mapa, en la dirección geográfica del vecino según `MED_POS`/`MED_POS_RO` (`bearing`), y dentro de un margen de ±50° busca el paso más llano. Un camino aplanado (pads con `road:true`, que mandan sobre los demás en `islandH`) va desde las afueras del pueblo hasta la puerta; `destHouses` no construye encima. Al llegar a la puerta se camina (unos 5 km por hora de juego, como mucho 30 h) hasta la puerta del mapa vecino que mira hacia el de origen. En la ciudad de partida, las puertas están al final de los caminos (`homeGate`): Atenas, Vía Sacra → Mégara, camino del norte → Platea, noreste → Maratón; Roma, Vía Aurelia → Etruria, Flaminia → Umbría, Salaria → Piceno, Labicana → Samnio, Apia → Campania. El plano marca las salidas («→ destino»).
- **Mapas nuevos** para completar la red (`SIMPLE_GR`, `SIMPLE_RO`, `defineSimple`, `buildSimple`): Larisa (Tesalia, con caballos), Pela (Macedonia), Dodona (Épiro, encina y calderos), Calidón (Etolia), Egio (Acaya), Itome (Mesenia) y Calcis (Eubea), y en Italia Regium (Brucio). Cada uno tiene pueblo, santuario y una estela. El arriero también llega a ellos.
- Red de Grecia: Atenas–Mégara–Corinto–Micenas–Argos (–Epidauro, –Mantinea–Esparta–Itome–Olimpia), Corinto–Egio–Olimpia, Mantinea–Olimpia, Atenas–Platea–Tebas (–Calcis, –Delfos–Termópilas–Larisa–Pela/Dodona), Delfos–Calidón–Dodona, Atenas–Maratón. Italia: Roma con Etruria, Umbría, Piceno, Samnio y Campania; Etruria–Liguria/Emilia, Umbría–Piceno/Emilia, Samnio–Campania/Apulia, Campania–Lucania–Regium, Apulia–Lucania, Emilia–Liguria/Transpadana/Venecia, Transpadana–Venecia/Liguria. Las islas, Hispania y África siguen siendo por mar.

### Novedades de la versión 33: días y acontecimientos
- **Días:** al pasar la medianoche empieza un día nuevo (`state.day`, `addHours`, `newDay`; la tecla T y los viajes también cuentan). El reloj muestra «día N» y, si lo hay, el acontecimiento del día.
- **Acontecimientos** (`EVENTS_ATENAS`, `EVENTS_ROMA`, `todayEvent`, `evCrowd`): cada uno tiene día, repetición (`every`) o `once`, horas y lugar; ese día aparece una multitud allí (y puestos de mercado en las nundinas) y un aviso al amanecer. Atenas: Asamblea en la Pnyx (día 3, cada 8) y Grandes Dionisias (día 5). Roma: nundinas en el Foro (día 3, cada 8), inauguración del Anfiteatro Flavio (día 5), batalla naval en la naumaquia (día 8, cada 9) y carreras en el Circo Máximo (día 11, cada 9).
- El diario, en «Primeros pasos», muestra el día, el acontecimiento de hoy con su explicación y el próximo (`calendarHTML`).

### Novedades de la versión 32: primeros pasos
- **Diez misiones de iniciación por época** (`STEPS_ATENAS`, `STEPS_ROMA`, `STEPS()`): política, estelas, lecciones, plano, religión, mitos o espectáculos, caballo, teatro, vida cotidiana y sueños. Cada una tiene `ok()` (se comprueba con el progreso normal del juego o con `state.steps`) y `at()` (hacia dónde apunta el rombo de la brújula).
- Mientras quedan misiones, el objetivo de arriba a la izquierda muestra la siguiente (`curStep`) y la brújula apunta a su destino (`guideTarget`, en lugar de `nextTarget`). `stepsTick` las comprueba cada medio segundo: +1 moneda por misión y +5 al completarlas. Las banderas nuevas son `state.steps.map` (`openMap`) y `state.steps.teatro` (`watchingPlay`); `ok:<id>` marca las ya recompensadas, y al empezar la partida lo hecho antes cuenta sin recompensa.
- Pestaña «Primeros pasos» en el diario (la primera, y la que se abre por defecto), con la opción de ocultarlas (`state.steps._off`).

### Novedades de la versión 31: cultos de Oriente en Roma
- **Iseo y Serapeo del Campo de Marte** (`romaIseum`, dentro de `romaCampus`): patio entre pórticos con obeliscos, esfinges, pilono, templo de Isis y exedra de Serapis; una procesión de fieles con sistros y el sacerdote con el agua del Nilo recorre el patio (`ROMA.isiacs`, en `updateRome`). Personaje: Sarapión, sacerdote de Isis (`sarapion`, inventado).
- **Templo de la Gran Madre en el Palatino** (`romaMagnaMater`, junto a la cabaña de Rómulo), con tres galos que bailan con tambores (`ROMA.galli`). Personaje: Licinia, devota (`licinia`, inventada).
- **Sinagoga del Trastévere** (en `romaQuarters`), inspirada en la de Ostia, con la menorá sobre la puerta y una pila. Personaje: Débora, tejedora judía (`debora`, inventada), que completa a Junia (cristianos) y a Flavio Josefo.
- Ensayo «Dioses venidos de Oriente» (Gran Madre, Isis y Serapis, judíos y cristianos, Diosa Siria, Ma-Belona y por qué no hay Mitra todavía), dos fechas en la cronología, siete términos en el glosario, la zona «Iseo y Serapeo» y cuatro estelas. El Panteón ya dice que el incendio de este año lo ha dañado, como el ensayo de contexto.

### Novedades de la versión 30: la boda romana
- **Pomponia, la pronuba** (`pomponia` en `ROMA_DEST_NPCS`, inventada), a la puerta de la **casa de los Valerios** (`DOMUS_NOVIA`, `buildDomusNovia`: la misma planta que la domus del Celio, 130 m al oeste en la misma calle, con otras pinturas; `buildDomus(true)` la construye sin estelas ni personajes). Enseña «La boda romana» (esponsales, días buenos y malos, divorcio) y ofrece asistir a la boda (`n.wedding`).
- **La boda de Valeria y Quinto** (`ROMA_BODA`): catorce escenas con el motor de las esferas, pero en la Roma real. `stageKit` acepta `E.origin` (aquí, la domus del Celio, casa del novio) y los episodios admiten `vt`, `vf`, `vtEnd`, `endLabel`, `exitLabel`, `onStart`, `onEnd` y `reward`. Escenas: la víspera ante el larario, el peinado y el flammeum, los auspicios con sacrificio, las tablillas nupciales, la dextrarum iunctio, el banquete en el triclinio (`bodaRecline`), el rapto fingido, el cortejo por la calle con antorchas y flautas (`BODA_RUTA`, `BODA_CORTEJO`, `bodaCortejo`), las nueces y las tres monedas junto al altar compital, las jambas untadas y «Ubi tu Gaius, ego Gaia», el umbral, el agua y el fuego con el lecho genial, el dormitorio y el día siguiente. `bodaLay` coloca a los personajes de cada escena y oculta a los demás; mientras dura se ocultan Filero, Pomponia, el cliente y las estelas cercanas. Las escenas de la tarde usan una luz de lámparas (`ROMA.bodaLight`, siempre en la escena para no recompilar materiales). Al terminarla: +3 sestercios la primera vez (`state.seen.boda`).

### Novedades de la versión 29: la domus visitable y una Roma más fiel
- **Domus a tamaño real** (`H_dom` escalado: huella de 26 × 42 m) y **domus visitable del Celio** (`buildDomus`, `DOMUS`): fauces con CAVE CANEM, tiendas a la calle, atrio con impluvio, larario, alas con máscaras de antepasados, tablino, cubículos, biblioteca, peristilo con jardín y fuente, triclinio con tres lechos, cocina y letrina. Pinturas del cuarto estilo (`domusWallTex`), suelos de mosaico, opus signinum y emblema (`domusFloorTex`), doce estelas `domus_*` y Filero, el atriense.
- **Barrios según la Roma del 80** (`RQUART`, `romaQuarter`, `romaCity`): cada zona tiene un tejido (`dense`, `rich`, `campus`, `horti`, `open`) y la orientación de sus calles. Las ínsulas van en manzanas continuas, dos filas espalda con espalda con la fachada a la calle y callejas de 5 a 10 m; cada fila de manzanas se desplaza al azar. Subura, Velabro, Vía Lata y Trastévere son densos (en la Subura, ínsulas más altas); Celio, Aventino y Quirinal mezclan domus con jardín e ínsulas; el centro del Campo de Marte tiene pocas ínsulas entre los monumentos y el norte es campo abierto; hay jardines de Mecenas, Lamia, Salustio y Lúculo. Fuera de esas zonas, ínsulas en los valles y barrio mixto en las colinas. La ocupación se marca en celdas de 2 m (`markRect`/`freeRect`), así que los edificios pueden tocarse sin solaparse. Hay unos 2.600 edificios (antes 1.084).
- **Muralla serviana** (`SERV`, `SERV_GATES`, `romaQuarters`, `portaServ`): tramos de toba de 5 m que se conservan a trozos (más enteros en el agger del Esquilino), con puertas de arco donde la cruzan las calles: Trigemina, Raudusculana, Capena, Caelimontana, Querquetulana, Esquilina, Viminalis, Collina y Fontinalis.
- **Edificios nuevos:** almacenes de Galba y de Lolio junto al Emporio (patio con celdas), Naumaquia de Augusto en el Trastévere (estanque con isla, naves y bosque sagrado) y el ala del Opio de la Casa Dorada.
- **Calles nuevas:** Vía Lata (la parte urbana de la Flaminia), Vico Patricio, Clivo Suburano, Vico Largo, Alta Semita, Vía Salaria y Vía Nomentana. El Argileto ahora termina en la Subura. Los índices 0-10 de `ROADS` no cambian (los usan los paseantes).
- **Estelas nuevas:** muralla serviana, Porta Capena, almacenes de Galba, Naumaquia de Augusto, Casa Dorada, las ínsulas y las catorce regiones. Hay nueve zonas nuevas (Velabro, Emporio, Quirinal, Viminal, los jardines, la Naumaquia y la Casa Dorada) y etiquetas nuevas en el plano. El suelo de la ciudad es ahora de tierra batida, salvo en los jardines.

### Novedades de la versión 28: Termópilas, Cartago y mapa ampliable
- **Termópilas** (Atenas; `termopilas` en `GREECE_DESTS`): el paso entre el monte y el mar. Tiene Antela y el santuario de Deméter Anfictiónide, las aguas calientes con vapor, el muro de los focidios, la colina con el león de Leónidas y el epigrama de Simónides, y el sendero de Anopea. Las estelas cuentan curiosidades: el mar que se alejará, los supervivientes y la frase de Dieneces. El personaje es Lampón (`lampon`, inventado). La esfera histórica tiene ocho escenas: «La batalla de las Termópilas».
- **Cartago** (Roma; `cartago`, `sea:true`, `net:'afr'`): se va en barco con el naviero del Emporio. Tiene la Byrsa con el Capitolio y el foro, el puerto circular (`I.lake`) con la isla del almirante, el tofet, el anfiteatro y estelas sobre Catón, la sal (un mito moderno) y el púnico que se sigue hablando. El personaje es Gayo Julio Himilcón (`himilcon`, inventado). La esfera histórica tiene siete escenas, «La tercera guerra púnica», desde los higos de Catón hasta Escipión llorando con Polibio.
- **El mapa del Mediterráneo se puede ampliar** igual que el plano: rueda, botones, pellizco y arrastre. La vista está en `MED.v`, y la gestionan `medZoom` y `medClamp`; `drawMed` redibuja en vectores. Al ampliar (×2 o más) aparecen más ciudades: las de importancia −1 en `MED_INFO`, que son los destinos del juego y otras menores.

### Novedades de la versión 27: Maratón
- **Maratón** (`maraton` en `GREECE_DESTS`, bloque en `buildGreece2`): por tierra con Lisicles. Tiene el Soros, el túmulo de los plateenses, el trofeo de mármol, el santuario de Heracles, la marisma y el demo. El personaje es Hegesias (`hegesias`, inventado), nieto de un combatiente.
- **Esfera histórica «La batalla de Maratón»** (`hist:true`): con ese campo, la esfera dice «momento histórico» en lugar de «mito». Tiene siete escenas: el desembarco, Filípides, el consejo de Milcíades y Calímaco, la carga a la carrera, el envolvimiento del centro persa, la lucha en las naves y el Soros.

### Novedades de la versión 26: Grecia continental, Italia, Hispania, dioses de Roma y el Mediterráneo
- **Polis de Grecia continental y del Peloponeso** (Atenas; `GREECE_DESTS`, `defineGreece2`, `buildGreece2`, `greekArrive`): Mégara, Corinto, Platea, Delfos, Argos, Epidauro, Mantinea y Olimpia, por tierra con Lisicles. Cada una tiene estelas, aldeanos con frases, casas y un personaje con lección (`GREECE_NPCS2`): Euclides de Mégara (histórico), Nicandro, Eutíades, Teodoro, Dionisodoro, Sóstrato, Calias y Aristarco. Todo está fechado en el 386 (paz del Rey, fin de la unión de Corinto y Argos, Platea reconstruida, Mantinea a punto de ser disuelta, los Zanes del 388…).
- **Roma: las once regiones de Augusto y cinco ciudades de Hispania** (`ROMA_DESTS`, `defineRomaDests`, `buildRomaDests`, `romaTravel`). Neápolis (Pompeya sepultada y el Vesubio), Brundisium, Paestum, Saepinum, Asculum, Ariminum, Tarquinii, Mutina, Genua, Verona y Comum se alcanzan con el cochero de la Vía Apia (`arriero`, `openRomaLand`). Tarraco, Barcino y Emporiae van en barco desde el Emporio (`buildPort`, `openRomaVoyage`). Ilerda y Emerita Augusta van por tierra desde Tarraco (`net:'hisp'`, `lfare`, `ldays`, `HISP_DRIVER`). Hay 16 personajes nuevos (`ROMA_DEST_NPCS`, fuentes en `ROMA_DEST_SRC`).
- **Terreno de los destinos:** `islandBase` admite costa por un lado (`coast`, `coastAt`) y lagos (`lake`); `buildIslandMesh` admite `step`, `green` y `tint`. Helpers comunes: `ringWall`, `rectWall`, `greekTheatre`, `stadiumG`, `tumulus`, `pool`, `plume`, `destHouses`, `romaVillagers`, `destTrees`, `amphi`, `forumR`, `crane`, `vineyard`.
- **Dioses de Roma fuera de la ciudad** (`ROMA_GODS`, `romaGodSpot`): Júpiter, Juno, Minerva, Marte, Venus, Neptuno, Mercurio y Vulcano (los griegos con nombre romano), y Jano, Quirino, Fauno, Silvano, Fortuna y Tiberino (los propiamente romanos, `native:true`, «divinidad romana»). Cada uno está junto a un lugar de su culto, con tres temas y un encargo. Hay un tipo de encargo nuevo: `lesson` (aprender la lección de un personaje). La pestaña «Dioses» del diario y el contador «Favores» funcionan ya en las dos épocas.
- **Ocho esferas de sueño nuevas:** Apolo y la serpiente Pitón (Delfos), Pélope e Hipodamía (Olimpia), Belerofonte y Pegaso (Corinto) y El nacimiento de Asclepio (Epidauro) en Atenas; Eneas y la Sibila de Cumas (Neápolis), Tages (Tarquinii), Faetón y el Erídano (Mutina) y Antenor y los vénetos (Verona) en Roma. Para montarlas hay helpers de escena: `epiSnake`/`snakeCoil`, `chariotK`/`chariotRun`/`raceX`, `pegasusK`/`pegFlap`.
- **Mapa del Mediterráneo** (botón «Mediterráneo» del plano; `MED`, `MED_SEA` y demás costas en [longitud, latitud], `MED_INFO`, `buildMed`, `drawMed`, `setMed`): proyección equirrectangular de 10° O a 42° E. En Atenas muestra el mundo del 386 (el Imperio persa tras la paz del Rey, Cartago, Egipto independiente, los dominios de Dionisio, los pueblos de Italia…); en Roma, el Imperio del 80 con sus provincias, los partos, los dacios, los sármatas y los nabateos. Una flecha marca dónde estás (`MED_POS`, `MED_POS_RO`).
- Arreglado un fallo antiguo de `stoa()`: el tejado a dos aguas tenía cambiados el largo y el fondo, y dejaba tejas flotando.

### Novedades de la versión 24: sueños míticos, Cnosos, antorcha, mar de Ulises y colisiones
- **Colisiones de edificios** (`sealFootprints`, al final de `bootWorld`): las huellas con nombre cuyo perímetro tiene menos de un 35 % de muro sólido se cierran con `addBox`, salvo los recintos abiertos (`OPEN_FP`: teatros, foros, templos…) o si hay alguien dentro. También se cierran las piezas macizas de la escena (cajas y modelos instanciados de 3 a 70 m de lado y más de 2,5 m de alto) que no tenían colisión. `__d.sealed` lista lo cerrado.
- **Antorcha (tecla F, botón «Antorcha»):** `TORCH`, `buildHandTorch`, `toggleTorch`, `updateTorch`. La `PointLight` está siempre en la escena con intensidad 0, para no recompilar los materiales al encenderla. Al anochecer sale un aviso. Ojo: los materiales Lambert calculan la luz en los vértices, así que en muros grandes de pocas caras la antorcha apenas se nota; donde importa (el laberinto) se usa `MeshPhongMaterial`.
- **El sueño de Ulises** (minijuego de los viajes en barco, solo en Atenas y nunca desde o hacia Egina; `seaEligible`): al zarpar se ofrece soñar o seguir. Es un lienzo 2D (`#sea`, `SEAG`, `seaCourse`, `seaTick`, `seaDraw`). Se gobierna con A/D o las flechas, y Espacio tapa los oídos (sin gobernar). Hay rocas, tres rocas de sirenas (canto con vibrato, corriente que arrastra y medidor de «hechizo»), y el estrecho con Escila (ataques avisados con sombras rojas) y Caribdis (remolino que sorbe y vomita cada 7 s). Empiezas con 6 compañeros. La primera vez que lo pasas, +3 óbolos (`state.seen.odisea`). En pantallas táctiles tiene botones ◀ ▶ y «Taparse los oídos».
- **Esferas de sueño** (`EPI`, `EPISODES`, `buildSpheres`, `openSphere`, `epiStart`, `epiBeat`, `epiTick`, `epiEnd`): flotan junto a lugares y se activan con E. Cada episodio monta un escenario a 3000 m sobre el jugador (`stageKit`: suelo, colinas, agua, árboles, personas, animales de cajas `makeBeast`, aves `flock`, lluvia, destellos) y avanza por escenas con E/Enter (← vuelve atrás, Esc despierta). Cada escena tiene texto, hora del día, cámara (`cam`, `cam2` o `camf`) y animación (`enter`/`upd`). La primera vez que se completa un episodio da +2 monedas (`state.seen['ep:'+id]`).
  - Roma: **Rómulo y Remo** (junto al Tíber, en el Foro Boario: la loba, los augurios con 6 y 12 buitres, el surco del pomerio y la muerte de Remo), **La muerte de Rómulo** (Campo de Marte: tormenta, nube, Próculo Julio y Quirino), **Las sabinas** (Foro, junto al Lacus Curtius) y **Horacio Cocles** (junto al Emporio).
  - Se ven en el plano (M) y en el minimapa como una esfera azul con un aro (`sphereIcon`); las ya soñadas, en gris azulado. Las de las islas solo aparecen en el plano de su región.
  - Atenas: **Atenea y Poseidón** (Acrópolis, junto al Erecteion), **El juicio de Orestes** (Areópago), **El caballo de Troya** (Troya) y **El palacio de Minos y el laberinto** (Creta).
- **Cnosos soñado** (`KNOS`, `buildKnossosDream`, `knossosTravel`, `updateKnossos`, `minotaurEncounter`): escenario fijo a 800 m sobre el mar, al sur de Creta. Tiene patio central con columnas minoicas rojas, cuernos de consagración, fresco del salto del toro, sala del trono con grifos, pithoi, Ariadna y cinco estelas. Al norte está el **laberinto**: 9×9 celdas de 5 m generadas con semilla fija y techado salvo la sala central; dentro no se ve sin antorcha de noche. El **hilo de Ariadna** es una línea roja que se va soltando a tu paso. En el centro está el Minotauro (Asterión): se lucha «como Teseo» o se huye. Al salir del laberinto con el Minotauro vencido se cobra la recompensa del episodio. En los escenarios de altura no se aplica el límite de la isla (`tryMove`, `player.feet>400`).

### Versión 21: catalán e inglés
Todo el juego está traducido (interfaz y contenido de las dos épocas). Si en el futuro falta alguna traducción, ese texto se muestra en español.
- **Selector de idioma:** botones Español · Català · English en la pantalla de épocas y en la de inicio, y un desplegable ES/CA/EN en la barra del juego. Se guarda en `localStorage` (`mundo-clasico-lang`) y en la dirección (`?lang=ca`); cambiarlo recarga la página en la misma época (`setLang`). `langQuery()` conserva el idioma al volver al selector de épocas.
- **Cómo funciona** (`fuente/i18n.py`, lo llama `construir.py`): un tokenizador de JavaScript en Python (comprobado contra acorn: encuentra los mismos 12.263 literales) localiza las cadenas del script principal. Las que tienen traducción se envuelven al construir: `'texto'` → `_t(id,'texto')` y las plantillas `` `Lecciones ${a}/${b}` `` → `_tt(id,["Lecciones ","/",""],a,b)` (clave del diccionario: `Lecciones {0}/{1}`). En tiempo de ejecución `_t` devuelve `I18N.tr[LANG][id]` o el español. Como se traduce cada literal donde aparece, valen igual para datos (NPCS, MORE…), avisos, canvas (plano, minimapa, etiquetas) y comparaciones entre literales. Los textos fijos del HTML (nodos de texto, `title`, `placeholder`, `aria-label`) los traduce `i18nStatic()` al arrancar con `I18N.html`.
- **No se traducen** las claves de objeto ni las palabras sueltas en minúsculas junto a `id:`, comparaciones o al principio de listas (`idlike`): son identificadores (lugares, estados) y el progreso guardado no depende del idioma.
- **Diccionarios:** `fuente/i18n/*.txt`, bloques de tres líneas separados por una línea en blanco: español (o `@clave`, los 8 primeros caracteres hexadecimales del SHA-1 del texto en español, para no repetir párrafos), catalán e inglés. `=` significa «igual que en español»; una línea entre comillas dobles se lee como JSON (**obligatorio si empieza o termina en espacio**: el editor borra los espacios finales). Las líneas que empiezan por `#` son comentarios.
  - `01_interfaz.txt` (interfaz), `02_nombres.txt` (personajes, cargos, lecciones, lugares, zonas, títulos), `10_npcs_atenas.txt` (diálogos de Atenas)…
  - `python fuente/i18n.py pendientes [grupo…]` escribe en `fuente/i18n/pendientes.md` lo que falta, agrupado por la declaración que lo contiene (NPCS, MORE, SRC…), con su clave @. Ahora da **0**: cualquier texto nuevo en español debe añadirse a un diccionario (el último es `44_suenos_mar.txt`). Los literales de código que parecen texto (ids, teclas, colores…) van en `fuente/i18n/no_traducir.lst`, una clave @ por línea. `python fuente/i18n.py huerfanas` lista las entradas que ya no corresponden a ningún texto (por ejemplo, si se ha cambiado el español). Al cargar los diccionarios se avisa si una clave está repetida con traducciones distintas.
  - Los textos fijos del HTML se pueden poner con clave literal o con clave @.
  - Una frase con valores intercalados se traduce mejor como plantilla: si el orden de las palabras cambia entre idiomas, conviene pasar la concatenación a `` `…${x}…` `` en el fuente.
- **Platón con IA** responde en el idioma elegido: `AI_LANG` se añade a las instrucciones (que siguen en español).
- **Glosario:** `glIndex()` indexa las variantes españolas y, en catalán e inglés, también el término traducido.
- Las inscripciones griegas y latinas de las estelas no se traducen.
- **Pruebas sin acceso a la CDN:** en este entorno Chromium no llega a cdnjs/jsDelivr; se instala `three@0.128.0` con npm y Playwright sirve `three.min.js` y `GLTFLoader.js` en local (`page.route`).

### Novedades de la versión 20: ropa más fiel
- `personMat(hex,kind,o)` admite variantes de sombreado sobre las mismas piezas: `o.bare='exo'` (exomis: hombro y pecho derechos de color piel), `'chest'` (sin quitón: torso desnudo por encima de 1,02 m y color del manto por debajo) y `o.border` (cenefa de dos franjas a `o.by` m del bajo; colores en `BORDER_C`, al azar en un 30 % de las personas).
- Opciones de `makePerson`: `exomis` (túnica corta, piernas al aire, sin manga derecha) y `himOnly` (solo himation, sin mangas). Las llevan Manes, Timócrates, Carión, el hilota y el pastor (exomis), Antístenes y Sócrates en el sueño (himation), y en los paseantes de Atenas un 24 % de los hombres (exomis) y un 12 % (himation).
- **Pilos:** los mortales con `spear` llevan un casco cónico de bronce (`PILOS_G`) y se les ve la cara; el corintio queda para los dioses o con `helmet:'corinth'`.

### Novedades de la versión 19: terreno bajo los edificios y personas
- **Explanadas** (`FLATS`, `flatAt`, `applyFlats`; `terrainH` envuelve a `terrainH0`): tras construir los edificios (Atenas: después de `buildMyHouse`; Roma: después de `romaDecor`), para cada solar con nombre (y para todos en Roma y en las islas) se lanzan rayos desde la malla del terreno hacia abajo. Si un suelo o peldaño queda tapado (hasta 1,3 m), el terreno se rebaja a esa altura con un rellano de 5 m y una transición de 7 m, y se recalculan los vértices de la malla interior y de las islas. Solo se rebaja; `noFlat` excluye un solar (tu casa).
- Comprobación con el censo por rayos: en Atenas, de 47 edificios afectados a 3, todos falsos positivos (cimientos enterrados a propósito bajo peldaños visibles); en Roma, de 12 a 1 (9 cm).
- **Personas** (`makePersonGLB`): oclusión ambiental horneada en los vértices de las piezas `P_` (`bakePersonAO`), materiales propios (`personMat`) con pliegues en la ropa y mechones en el pelo en el espacio de cada pieza, 7 tonos de piel (`PSKIN`), complexión variable (salvo niños y jugador, `noVary`), cejas y boca en una sola malla con colores por vértice (`faceGeo`, colocadas con un rayo contra la cabeza) y más variedad en los paseantes de Atenas (velos, trabajadores sin manto, más colores). Coste medido en el Ágora: 18,8 → 19,7 ms.

### Novedades de la versión 18: tu casa y clases de sofistas
- **Tu casa** (`buildMyHouse`, tras `buildAthensSchools`): casa ática con patio al suroeste del Ágora. Elige el primer solar de una lista sin calles que lo crucen, con la fachada hacia la calle más cercana y el suelo a la altura del punto más alto del terreno. Tiene altar de Zeus Herkeios, pozo, telar, pórtico, almacén, herma en la puerta y andrón con puerta descentrada, mosaico de guijarros, zócalo rojo y cuatro divanes. Estela `casa`.
- **Jantias** (`mayordomo`, ficticio) contrata a un sofista (`sophistHire`, `sophistMenu`). El elegido se guarda en `state.sophist`; `houseApply()` lo muestra en el andrón con cuatro alumnos y un pedagogo (`HOUSE.kids`) y oculta a los demás con `npcObj.hidden`, que respetan el culling, `findFocus`, `nextTarget`, el plano y el minimapa.
- **Sofistas** (`HOUSE_NPCS`, históricos): Pródico (sinónimos; Heracles en la encrucijada), Hipias (arte de la memoria; saber enciclopédico y «lo bello»), Alcidamante, discípulo de Gorgias (Encomio de Helena; estilo gorgiano e improvisación) y Eutidemo (sofismas del Eutidemo; Protágoras y los Discursos dobles). Cada uno tiene 3 temas, quiz, 2 clases con ejercicios (`classes`), 5 temas en `MORE` y fuentes en `SRC`.

### Novedades de la versión 17: «Cuéntame más», plano ampliable y Aristeo
- **«Cuéntame más»:** objeto `MORE={id:[[título,texto],…]}` (antes de `R_NPCS`), con 5 temas extra para cada uno de los 102 personajes (73 de Atenas, sueño, Esparta y Micenas incluidos; 29 de Roma). La opción aparece en `renderOpts` cuando se ha escuchado algún tema normal; `moreMenu(n)` muestra la lista y guarda lo escuchado en `state.seen['x:'+id]`.
- **Eudico de Larisa** tiene 6 temas extra, sobre caballos famosos: Janto y Balio (Aquiles), Bucéfalo (avisando de que es el futuro), Pegaso, Arión y otros, caballos tesalios y doma.
- **Aristeo de Metaponto** (`PITAGORICO`, ficticio), junto a la entrada de la Academia: dice ser Pitágoras reencarnado. Tiene 4 temas, quiz, fuentes en `SRC.pitagorico` y 6 temas extra (teorema, números, acusmata, leyendas, pitagóricos del siglo IV, carne y habas).
- **Plano (M) ampliable:** rueda, botones + / − / ◎ (centrar en mí) / ⤢ (ver todo), arrastrar y pellizcar (`MV`, `mapV`, `mapZoom`). A partir de ×1,5 usa un plano de alta resolución (`MAPHI`, ~1 s la primera vez); desde ×2,2 rotula personajes, lugares descubiertos y dioses, apartando las etiquetas que se pisan.

### Novedades de la versión 16: «La escuela de Atenas» y diálogo con IA
- **Biblioteca:** ensayo «La escuela de Atenas» de Rafael con el fresco y 15 puntos interactivos (`RAF_FIG`, `rfHTML`). La imagen (dominio público) está en `modelos/escuela_de_atenas.jpg` y `construir.py` la incrusta en el marcador `@@RAFAEL@@`.
- **El sueño de la Academia** (`buildRaphaelHall`, `poseDream`, `dreamTravel`, `DREAM`): la estela «Los olivos de Academo», junto a la Academia, te lleva a la sala del fresco, construida a 600 m de altura sobre los campos (bóveda de casetones, escalinata, hornacinas con Apolo y Atenea, suelo de mármoles). Trece filósofos del fresco son personajes con lección (ids `r_*`): Rafael, Platón, Aristóteles, Sócrates, Alcibíades, Pitágoras, Heráclito, Diógenes, Euclides, Ptolomeo, Zoroastro, Hipatia y Epicuro. La estela «Despertar» devuelve a la Academia. Las estelas con acción usan `pl.go`.
- **Discusión libre con Platón** (`aiChat`, `AI`, `AI_RULES`): en el Platón de la Academia y en el del sueño. Usa la capacidad `sample` del artefacto (se publica con `capabilities: {sample: {}}`): cada respuesta gasta la cuenta de Claude de quien juega, que debe dar permiso la primera vez. Si `claude.use('sample')` no responde (en local, por ejemplo), la opción no aparece. Terminar una discusión de al menos cuatro intervenciones da 2 óbolos una vez.

### Novedades de la versión 15: acabado
- **Texturas procedurales** (`PTEX`: sillería de mármol y de piedra, ladrillo, enlucido, tejas, madera, follaje, corteza y suelo), generadas en canvas al cargar y repetibles sin costuras (`pnoise`, `pfbm`, `procTex`, `ashlarTex`).
- **Proyección triplanar** (`triplanar(mat,tex,escala,flat)`): parchea un `MeshLambertMaterial` con `onBeforeCompile` para muestrear la textura según la posición en el mundo; funciona con instancias y con piezas sin UV. Se aplica a `M.marble`, `M.stone`, `M.limestone`, `M.tile`, `M.wood`, `TRAV`, `BRICK`, `PLAST`, `TUFA`, las gradas (`RING_M`), los enlucidos y, por papel, a las piezas de Blender (`whiteRole`, `roleMat` en `placeModules`). El terreno usa `terrainMat()` (proyección desde arriba y tinte cálido).
- **Luz:** mapeo tonal ACES (`renderer.toneMapping`, exposición 1,05), sol más intenso, luz del cielo ajustada en `updateSky`, sombras de 4096 px (2048 en móvil) que cubren 260 m.
- Ojo con la caché del navegador al probar en local: añade `&v=N` a la dirección para forzar la recarga.

### Novedades de las versiones 12 a 14
- **Escuelas y clases.** Motor genérico de clases: un NPC con `classes` (`{id,title,pages,ex}`) ofrece «Asistir a una clase» (`classMenu`, `classPage`, `classEx`); acertar todos los ejercicios da una moneda y se guarda en `state.seen['c:'+id]`. Salas con interior (`schoolRoom`, `seatKid`, `teacherChair`).
  - Atenas (`buildAthensSchools`, antes de `buildHouses`): escuela de letras (Cálias: letras, escritura, números áticos, Homero), escuela de música (Lisístrato: lira, modos, canto) y palestra (Cleómaco: lucha, pentatlón, aceite y estrígilo), con alumnos y pedagogos (`SOCIAL.school`, visibles de día y cerca).
  - Roma (`romaSchools`, antes de `romaCity`): pérgola del maestro Flavio en el Argileto (letras, cuentas, tablilla, Doce Tablas) y escuela del gramático Tito Verrio (Virgilio, partes de la oración, griego); Quintiliano da clases de retórica (cinco partes, suasoria, controversia, memoria).
- **Decoración de Atenas** (`athensDecor`, antes de `placeNPCs`): Ágora de tierra apisonada, calles de grava con desagües de piedra (`athensRoadsDecor`), 34 puestos de mercado con vendedores que pregonan, plátanos de Cimón, Tiranicidas, Conón y Evágoras, estelas con decretos, hermas y hecateos en los cruces, fuentes públicas y pozos.
- **Esparta y Micenas** (`defineGreeceLayout`, `buildSparta`, `buildMycenae`): Esparta sin murallas, con aldeas, acrópolis con Atenea Calcieco, Pórtico Persa con estatuas de persas, comidas comunes, tumba de Leónidas, Artemis Ortia, Platanistas, Menelaion y el Eurotas; personajes Agesilao, Cinisca (históricos), un hilota y un muchacho de la agogé. Micenas en ruinas: murallas ciclópeas, Puerta de los Leones, círculo de tumbas, palacio, Tesoro de Atreo (se entra por el corredor a la cúpula), fuente Perseia, aldea con pastor y Hereo de Argos con su sacerdotisa.
- **Roma (v12-13):** teatro (Plauto y Terencio), latinismos con Tito Verrio y decoración según las reconstrucciones (ver arriba).

## Convenciones del código
- **Coordenadas:** x = este, z = sur. `toW(lx,lz,x,z,a)` rota como `Object3D.rotation.y`. Hacia adelante del jugador = (−sin yaw, −cos yaw). Los modelos miran hacia +z (en Blender, hacia −Y).
- **Ágora:** `AG={x:-470,z:-330}` y `AL(lx,lz)` para posiciones relativas.
- **Terreno:** `terrainH`/`floorAt`. Colisiones con `addSeg`/`addCirc`/`addBox`/`resolve`. Para buscar un hueco libre: `findFree(x,z,r)`.
- **Construcción:** `buildWorld()` llama a buildAcropolis, buildSouthSlope, buildAgora, buildKerameikos, buildOutskirts, buildWalls, buildHarbor, buildIslands (Troya y Tebas incluidas), buildLandRoute, definePlaces, buildHouses, buildTrees, finishColumns, buildTorches, buildSocial, estelas, placeReliefs, placeNewNPCs, placeNPCs, buildPerformers, placeWalkers, buildGods, buildMount y finishRoofs. Antes, `loadModels` decodifica el GLB.
- **Posición de un NPC nuevo:** se añade en `NPC_POS` (en `placeNewNPCs` o en la función que construye su escena).
- **Guardado:** `localStorage`, claves `atenas-386-v1` y `roma-80-v1`.

## Cómo se ha probado
- Servidor local: `.claude/launch.json` lanza `python -m http.server 8386`. Se abre `atenas.html?modo=roma#debug` (o `?modo=atenas`): con `#debug`, el juego expone `window.__d` (jugador, caballo, dioses, estado, escena…).
- Para probar el respaldo sin modelos basta con abrir `fuente/atenas.src.html#debug`.
- Scripts de prueba con Playwright: en este entorno se dibujan pocos fotogramas por segundo, así que las animaciones avanzan despacio (dt máximo 0,05 s por fotograma). Para revisar un episodio, llamar a `__d.epiTick(0.05,t)` varias veces antes de la captura. Las transiciones con `setTimeout` también tardan más: mejor esperar con `waitForFunction(()=>__d.ui===…)`.
- Rendimiento medido con `renderer.render` más `readPixels` en una RTX 4070: Acrópolis 15,5 ms (v9: 14,8), Ágora 20,5 ms (v9: 26,2), campo 11,5 ms (v9: 8,9).
- En Blender, `modelos/atenas_modelos.blend` tiene las colecciones `people`, `arch`, `animals` y `gods`. Para cambiar una pieza: editarla, exportar la selección a GLB (sin UV, con normales, Y arriba, «aplicar modificadores») sobre `modelos/atenas_modelos.glb` y volver a ejecutar `construir.py`.

## Ideas para seguir
- Fase B de arquitectura, más allá de las columnas: entablamentos, frontones y muros con detalle según la distancia.
- Más esferas de sueño (Teseo y Egeo en el cabo Sunión, Prometeo, Eneas en el Lacio…) y un Minotauro que recorra el laberinto.
- Roma: interiores (Panteón, termas, basílicas), velario del anfiteatro, más escenas de vida cotidiana según la hora, y algún viaje, por ejemplo al puerto de Ostia.
- Triglifos y mútulos en relieve en los frisos dóricos (ahora son textura pintada).
- Más variedad de peinados y cuerpos; personas con nivel de detalle según la distancia.
- Trirreme y barco mercante modelados en Blender.
- v364 (4/12) Personajes, ronda 11: el casco corintio y la galea estaban colocados para la cabeza antigua y, con la de MakeHuman (ojos a 1,57 m), quedaban unos 10 cm altos (por la abertura del corintio se veía la coronilla): HELM_Z=1,56 y galea a 1,565. Las fíbulas de las mangas jonias se calculaban con el radio de una manga sin ajustar (SLV) y flotaban por fuera: ahora con el mismo radio. Para reproducir los modelos: Blender 5.3 con Python 3.13 (/opt/bvenv13, `pip install bpy==5.3.0`) y `NOSTOS_MH=todos` (sin él sale el cuerpo antiguo); luego personajes_unir.py. La prueba de rendimiento fotografía también al hoplita.
- v366 (4/12) Personajes, ronda 11 (2): mirada más abierta (párpado superior de la cabeza de MakeHuman subido 5 mm alrededor de cada ojo, LID_UP / NOSTOS_PARPADO: antes todos parecían tener sueño); el himation del ciudadano sube en diagonal hasta el hombro izquierdo (HIM_UP=0,28, antes 0,13: no pasaba de media altura del pecho); pilos más bajo (11,5 cm) y de copa redondeada en vez de cono truncado; en el juego (321) cada figura de una malla lleva su altura (±6 %) y su anchura (-7 a +9 %), calculadas de su ropa y colores. Regenerados los ocho tipos. herramientas/blender/comparacion_ronda11.png.
- v367 (4/12) Personajes, ronda 12 (las diez propuestas). personajes.py: variantes VAR (anciano canoso con barba larga y bastón, joven afeitado, esclavo descalzo y sin pilos, anciana; senex y servus en Roma), con la ropa de su tipo base (bk) y su edad de MakeHuman; manos relajadas (relax_hands: dedos juntos y algo curvados); motivos en el himation de la mujer y la palla (cloth_tex dots; la textura de la mujer se llama ahora himation_fem: con el mismo nombre que la del ciudadano se pisaban). personajes_unir.py: incluye las variantes (probé a proteger la cabeza en la versión aligerada: con el mismo presupuesto la ropa se agujereaba; se deja como estaba). construir.py: PJ con los 14 tipos (datos/ pasa de 59 a 80 MB). 322_personas_vivas.js: reparto de variantes por persona (bpKind), quien lleva bastón es el anciano, impostores de la variante = los de su tipo, la ropa se mueve con el viento (el código de 269 estaba tras #ifdef USE_COLOR_ALPHA y no se ejecutaba) y la boca se mueve al hablar (copia del material solo para la persona con la que hablas). herramientas/blender/comparacion_ronda12.png.
- v368 (4/12) Más juego en cada mapa (323-325). La primera vez que llegas a la ciudad principal o a un destino aparecen: (1) un jinete con su caballo que te reta a una carrera por controles con luz contra un rival que galopa (25 m/s, algo más o menos según vayas; si no tienes caballo te presta uno; pierdes si bajas); en Atenas, del Dípilon a la Academia y Colono; en Roma, por la vía Apia; en los destinos, un lazo por terreno libre (jpLoop). (2) Mesas de juego: petteia/latrunculi (094), tabas (175), pares o nones, la morra (micatio), la ostrakinda y el castillo de nueces; al ganar, paga y cuenta un dato del lugar (PRJ_D de 266 o la descripción del destino). (3) Recados encadenados contrarreloj (JPE en la ciudad; uno de dos tramos en cada destino): urgente = menos tiempo; frágil = se rompe si pasas más de 0,55 s en el aire a pie. (4) Inscripciones reales (JPI): 8 en Atenas, 7 en Roma, 5 en Delfos, Olimpia y Pompeya, con texto original, traducción, fecha, fuente y pista a la siguiente (botón para encender una luz); se avisa de copias y reconstrucciones (hermas de Hiparco, Panteón, Zanes). (5) Juegos atléticos (JPV, JPEV): agonoteta en la Academia, Olimpia, Delfos, Istmo y Nemea, y en Roma en el Circo Máximo (bigas), Istmo y Atenas; estadio y díaulos (← → alternando; en el díaulos, girar en el poste), salto con pesas, disco y jabalina (dos barras de tiempo) y bigas (canvas; si tomas la curva a más de 22 m/s te abres). Tres pruebas = corona (olivo, laurel, apio seco en el Istmo del 386 y pino en el romano, apio fresco en Nemea, ánfora panatenaica, palma). Se graba la posición de cada stadiumG (envoltura). (6) Seis misterios (325) con el motor de misiones (cat. «Misterios»): la fíala que falta, el esclavo en el altar de Teseo, el vino aguado (agoranomos), el perro perdido, el tabernero tramposo (ediles, «exactum ad Castoris»), el esclavo en la estatua de Augusto. Estado en state.jpm; informe jpReport().
- v369 (5/12) Naturalista, oráculos y casa (326-328). (5) Cuaderno del naturalista: un médico hipocrático junto al Asclepieion (no un discípulo de Aristóteles, que nace en el 384) o un lector de Plinio (muerto en el 79) en el templo de la Paz; 12 plantas por modo en su sitio (olivo de Atenea, plátano del Iliso, silfio de Cirene, higuera Ruminal, mirtos del Quirino…), un puesto de pescado con 4 especies en el ágora y en el macellum, y los animales del bestiario (FAUNA_INFO, state.fauna/seen). Estado en state.jpm.nat. (6) Oráculos: Dodona (tablillas reales, el roble, la paloma, el bronce de Corcira, lotes), el vendedor de oráculos del ágora (Tucídides II 54, el muro de madera, Creso), el augur del Capitolio (aves en canvas; la izquierda es favorable para los romanos), el arúspice (hígado de Piacenza, Claudio, Catón en Cicerón) y las suertes de Preneste (texto inventado, se avisa). Un augurio por día: favorable = +1 moneda en hasta 8 pagos (envoltura de cyPay); desfavorable = ofrenda de 1 moneda en el altar o el larario. state.jpm.or. (7) Casa: tres bancales (semillas por modo, un riego por día de juego, cosecha con monedas y un dato; se secan a los 3 días sin agua; jardín de Adonis en Atenas), estante de trofeos con las coronas de 324 a la vista y un resumen de cuadernos, y visitas que comentan (HUE_SAY). state.jpm.hue.
- v370 (5/12) Álbumes del coleccionista (329). Un coleccionista junto a los Epónimos o la basílica Emilia muestra seis álbumes con barra de progreso: monedas (179), vasijas (nuevas: 10 por modo con uso, dato y fuente; se encuentran al pasear, como premio de juegos, carreras y pruebas, o se compran a un alfarero del Cerámico o a un mercader de ánforas del Emporio, una al día), retratos (15 personas conocidas, state.seen m:), coronas (324), inscripciones (324) y naturalista (plantas y peces y 10 animales). Ventaja permanente al completar cada uno: +1 moneda en 5 pagos al día; el huerto no se seca; carro o litera de alquiler a cualquier sitio de la ciudad por 1 moneda (en Roma, litera porque la ley de César en la Tabula Heracleensis prohibía carros de día); +8 % de velocidad a pie; Sophía +5 y 15 monedas; plantas un riego antes. Estado en state.jpm.alb. También: vcSmokeTick (267) tolera entradas sin A.
- v371 (5/12) Esferas de sueño divergentes (330). Doce esferas ámbar (6 por modo) con otra versión de un mito ya soñado, contada por un autor posterior: Orestes según Eurípides (IT), Pitón según Éforo (Estrabón IX 3), el caballo según Pausanias I 23,8 y Plinio VII 202, centauros e Hidra según Paléfato 1 y 38, el diluvio según Luciano (Diosa siria 12-13); Rómulo según Promatión (Plutarco, Rómulo 2), Tarpeya según Propercio IV 4, la Sibila según Ovidio (Met. XIV) y Petronio 48, Ana Perenna (Fastos III), Europa según Luciano (Diál. marinos 15), Hércules según Diodoro IV 17-18 y Dionisio I 39-44. Se desbloquean a mitad de partida: mito original soñado + 6 mitos de tu época (DV_MID). Aparecen en el mismo mapa que el original pero en otro sitio (dvAt: un lugar de PLACES del mismo destino a 70-600/900 m, elegido por hash). Reutilizan el build del original; cada escena {b} toma cámara, actores y animación de la escena b (dvSync repite los enter anteriores) con texto nuevo y retoques (fx/fu/dbuild). Si el autor es posterior a la época del jugador, se avisa: «sueño del porvenir». state.seen dvu:/dvr:.
- v372 (5/12) Diez propuestas de jugabilidad, gráficos y optimización (000_planificador, 331, 332, 333, herramientas/convertir_ganchos.py, herramientas/pruebas/rendimiento.js, construir.py).
  Optimización: O1 planificador único (slowTick: un reloj de 100 ms, 2 tareas vencidas por ciclo o hasta 8 si caben en 4 ms; slowReport) en lugar de ~20 setInterval; O2 ganchos del fotograma (gfHook) en lugar de 57 envolturas de gfTick, con medición (gfHookReport); O3 piezas fijas de los escenarios de sueño unidas con mgGroup (ahorro pequeño: casi todo lo de los sueños está animado y vive en S.a); O4 liberar geometrías y materiales del sueño al despertar; O5 materiales Lambert de los sueños a la caché lam(); O7 juego.js también en gzip+base64 (datos/juegoz.txt, ~3,8 MB frente a 7,7) con DecompressionStream y vuelta a juego.js si falla; O8 copias iguales sueltas → InstancedMesh (en la práctica casi no hay: las repeticiones son partes de personas animadas); O9 avisos de la calidad automática y distancia de dibujado más corta si a calidad mínima va a menos de 24 fps; O10 prueba de rendimiento con referencia (todo.sh --rendimiento; ACTUALIZAR=1 para guardar). O6 (partir juego.js por época) descartado: el código es compartido; la ganancia de carga viene de gzip.
  Jugabilidad (332): diario en Metas y aviso al llegar a un destino; regateo con carácter (alfarero de los álbumes y puesto de ofrendas); concurso del corego (Atenas: 10 jueces, 5 votos sacados; IG II² 2318 para la reposición de un drama antiguo en el 386) o pantomima en el teatro de Marcelo (Roma); banquete con anfitrión (mezcla del vino, temas, 3 personas conocidas para Retratos); juicios Lisias 24 y 7, pauperies y finium regundorum; percances del viaje (40 %, uno al día); ofrendas en el día de fiesta; comparador tras cada esfera divergente; encargos de los dioses con figurilla completa (+1 moneda en cada pago ese día); acertijos del explorador (tablón junto a los Epónimos / el Miliario de Oro).
  Gráficos (333): símbolo dentro de cada esfera (de cerca), transición al sueño teñida por tipo con chispas y desenfoque, hora dorada, polvo de los carros del Circo, anillos al vadear, braseros de noche junto a tabernas y talleres, repisa de vasijas y vitrina de monedas en casa. Ya existían: viento en árboles y hierba (155/214/256), entablamentos con relieve y pintura (193), polvo al galopar (256), figurantes con carga (009 carry).
- v373 (5/12) Asociaciones (334). No había «hermandades» de jóvenes especializadas: un collegium iuvenum por ciudad (sobre todo fuera de Roma; Jaczynowska 1978, Ginestet 1991). El juego usa asociaciones de tipos reales: Roma · iuvenes del Campo de Marte (deporte; Estrabón V 3.8), cultores de Silvano (naturaleza; Dorcey 1992), lectores de Plinio en el templo de la Paz (mitos; círculo de amigos, no colegio). Atenas · Cinosarges (deporte; nothoi y Antístenes), devotos de Pan y las Ninfas junto al Iliso (naturaleza; cueva de Vari de Arquedemo de Tera), la Academia recién fundada (mitos), los Cacodemonistas (club de Cinesias, Lisias en Ateneo XII 551e; resta Eusébeia).
  Ingreso con cuota, tres rangos (experiencia 2 y 6), misiones go/race/nat/sight con tres compañeros que siguen al jugador (gfHook), ventajas: velocidad +5/+10 % (deporte), +1 moneda por observación nueva y lista de lo que falta (naturaleza), pista de esferas y +1 moneda por sueño nuevo (mitos). Avistamientos (5 por modo): aparición como en los sueños y luego «lo que contaban» y «lo que probablemente era» (focas, ballena, fósiles, fénix falso…); libro de avistamientos común a los dos modos. Certamen cada 4 días (preguntas). Licencia avisada: asociaciones de varones admiten a un personaje mujer. Estado en jpz().as; funciones asoz/asoOpen/asoEnd (asz, asOpen, asEnd y AS ya existían).
- v374 (5/12) Diálogos vivos (335). D1 voz sin palabras: blips sintetizados al escribirse el texto (formante según vocal; tono por persona; Atenas con más subida y bajada por el acento de tono del griego, Roma con golpe de intensidad; evocación, no reconstrucción). D2 viñeta ligada a TCAM.k (el encuadre de 040 talkCamera ya existía). D3 retrato: render a 112×112 de la figura del NPC (cámara a 1 m de la cara, hacia el jugador), caché por id, se mueve mientras TW escribe. D4 textos >380 caracteres por partes (clic o espacio). D5 tono de pregunta (curiosidad/respeto/atrevimiento/humor) con reacción por carácter (autoridad/sabio/pueblo) y ±1 de afinidad al día con FRIENDS. D6 memoria state.dlvm y comentario del día (fiesta, lluvia, noche, asociación, coronas); los rumores de 170 ya existían. D7 a tres: 28 % de que un NPC a <16 m intervenga, una vez al día por persona, botón «Seguir hablando con…». D8 efectos (¡exclamaciones!, fechas a.C./d.C., susurros) al acabar de escribir y ánimo junto al nombre. D9 cuenta atrás en jmDlg tensos (juicio, regateo, certamen…): Areté +1 una vez al día, sin castigo. D10 cuaderno de conversaciones (📖 del diálogo, pestaña del diario y categoría del Códice). Opciones en ⚙ (localStorage nostos-dlg).
- v375 (5/12) Umbrales (336) y game feel 6 (337). 336: int2Fade se sustituye por una puerta en CSS 3D según el sitio (griega, romana, ínsula, santuario, gruta, leyenda; umKind) con sonido; durante el negro, umSleep saca de scene.children todo lo de fuera (deja la sala ±160 m, luces, sprites, points, cielo, avatar) y libera con dispose() las geometrías y texturas que solo usa lo de fuera (se vuelven a subir solas al salir). Medido (Atenas, prueba): dentro 160 → 57 ms por imagen; geometrías en la tarjeta 3983 → 1618, texturas 391 → 192; dormir 47 ms, despertar 2 ms. La memoria JS no baja (reconstruir la ciudad costaría más). Guarda: slowTick 500 ms despierta si INT2.in desaparece o te alejas. localStorage nostos-umbral=off vuelve al fundido de antes. 337: ya existían salto con margen (042/043), vasijas que se tambalean (128), cámara lenta (226), sello (128), agua que frena (052); se añade coyote 150 ms, polvo y soplo al saltar, derrape al frenar, agarre de bordes (<0,5 m en el aire), peldaños con sonido y +7 % cuesta abajo, chapoteo y gotas, roces con transeúntes («¡Eh!» / «¡Cave!»), polvo y hojas de otoño, menú de gestos (tecla , o 🙋 táctil): saludar, sentarse, tabas (Pólux IX 99-100; Suetonio, Augusto 71; sin apuestas), óstrakon (Pólux IX 119; Minucio Félix, Octavio 3); «Buen día» (qAdd, rwDiscover, naturalista, tabas, óstrakon), resumen al amanecer, carta de hallazgo del naturalista, pulso de tímpano al correr o galopar, reverberación por convolución (sala, gruta, templo) insertada tras AUD.master, adelanto de cámara en giros en 3.ª persona y mirada breve al descubrir un lugar, vibración (navigator.vibrate en táctil y vibrationActuator del mando).
- v376 (5/12) Game feel 7 (338) y personas 8 (339). 338: al empujar a alguien se le cae algo (higo, papiro, óbolo…) y E se lo devuelve (+eu una vez al día); jadeo y viñeta roja con el aguante bajo, paso pesado; lo que recoges vuela a la barra y el avatar levanta el brazo; el foco se mantiene 350 ms (sin parpadeo); caída fuerte = voltereta si corrías o agacharse, con la cámara; resbalar en cuestas de tierra; mojarse con lluvia o al nadar (ropa oscurecida, pasos húmedos); carrera contra tu sombra entre dos lugares (récord en gf6z().rc); acariciar al perro amigo o a tu caballo (menú de gestos, tecla 5); los paneles se abren con un pequeño rebote y un golpe de sonido. 339: un envoltorio más de bp1Mat (programa «bp1p8», uniformes por material) y retoque de huesos envolviendo mix.update de cada figura: niños (antes sin figura de Blender: ahora se marcan con cfg.p8kid, bpKind les da joven/mujer o togado/romana y bpSwap les copia la escala; cabeza 1,2, piernas 0,9; bulla/lunula en Roma), sakkos en atenienses, rizos flavios en romanas, clavus ancho/estrecho por shader (pocos), hidria en la cabeza, ánfora al hombro, cesta en la mano, pies en la cuesta (dos huesos, <18 m), ojos que miran (quien habla y hasta 2 que pasan cerca; centro del ojo sacado de la malla), cejas y comisuras según DLV.mood, cabeza ladeada, balanceo al esperar, mayores encorvados, polvo y piel curtida por tipo, hojas lejanas de las variantes renderizadas en el juego (16×7 celdas de 64×128, color y máscara) y fundido tramado de 4 m entre figura y hoja (270 lee e[3] de la matriz). Ejes de los huesos (probados): la figura mira a +Z, chest.rotateX(+) inclina hacia delante, shin.rotateX(+) dobla la rodilla, thigh.rotateX(−) adelanta el muslo; los nombres de hueso pierden el punto (handR, footL). Manuales de vestimenta: docs/manuales_vestimenta.html (artefacto aparte).
- v377 (5/12) Cariátides de piedra. Ya eran estatuas (218 amplía stKind), pero 186 pintaba su ropa al 80 % como a una estatua de culto y de lejos parecían personas. Nuevo tipo 'arch' (makePerson con arch:true): mármol casi entero, con restos de color en ojos (0,55), pelo (0,3) y algo en el peplo (0,1). Colores de las Cariátides cambiados a los de mármol de 186, y stKind de 186 reconoce también blancos de piedra con piel igual a la ropa o al pelo; las seis figuras del patio de la Casa de las Vestales (029) pasan a mármol.
- v378 (5/12) Mini-PC con Intel N100 («Intel(R) Graphics (0x46D4)», 4 núcleos, 8 GB, Edge en Windows): la prueba de rendimiento daba 7-14 imágenes/s en Atenas y 1 por segundo en el Dípilon y la Pnyx, con el modo ligero apagado (099 solo lo encendía con ≤2 núcleos o ≤4 GB, y 309 solo en ChromeOS). Cambios: (1) 157 obTick: si obPath no encontraba camino devolvía null y `!OB.path` lo volvía a lanzar en CADA fotograma (A* de 5.000 pasos con isFree y floorAt por celda: el segundo por imagen del Dípilon, confirmado con el perfilador); ahora se reintenta cada 3 s. obPath con montón binario, 2.500 celdas como mucho y rejilla alineada con el mundo con caché de celdas entre cálculos (OB_CELL, se vacía al cambiar de etapa o al recolocar al guía): un recálculo pasa de 30-60 ms a <1 ms. (2) 099: accGpuName/accGpuWeak miran el nombre de la gráfica (Intel serie N, Jasper/Gemini/Apollo Lake por su código, HD Graphics antiguas, Mali, PowerVR, Adreno ≤5xx, SwiftShader/llvmpipe); una vez por equipo (ACC.gpuSeen) y si no se eligió el nivel a mano: modo ligero + nivel bajo + ACC.gpuWeak, que 258 cuenta como equipo modesto (K8.weak → sellado con 2 ms, menos figuras de Blender, resolución 85 %). (3) 274 k9Bench mide con el reloj real (el dt del juego está limitado a 0,05 y daba más imágenes de las reales). (4) 219 prueba de rendimiento: nombres sin tildes al elegir sitios (salía el Acrocorinto en vez de la Acrópolis y no salía el Ágora), mallas animadas contadas solo si se ven (traverseVisible), 10 s de espera tras cada salto, columna «Gráfica (ms)» con EXT_disjoint_timer_query si existe, y nivel/gráfica modesta en los datos del equipo. Sin GPU aquí: lo de la gráfica no se puede medir en este entorno; hay que repetir la prueba en el mini-PC.
- v379 (5/12) Segunda prueba del mini-PC (ya con modo ligero y nivel bajo detectados solos): Dípilon 0,9 → 18 imágenes/s, Pnyx 1,1 → 15, Pireo 6,7 → 17, Liceo 13 → 26; memoria 1.459 → 905 MB; seal2 de 8-10 ms a 0,05 ms de media. Lo más lento, el Partenón (11 imágenes/s: 1.074 llamadas, 2,2 M triángulos, 25 ms de dibujo y 31 ms de gráfica). Nuevo 340_figuras_lejanas: los personajes quietos (NPB.all) y las estatuas de tamaño natural (STB.list, escala ≤1,5) dejan de dibujarse a más de 110/180/350 m según el nivel (estatuas ×1,5), con la capa de 291 (lySet bit 1, sin tocar .visible), revisando 40 por fotograma; flReport. Desde el Partenón había ~80 figuras de piezas a más de 150 m (10-15 llamadas cada una), pero comparado igual con igual (capas respetadas) casi todas ya las quitaba la oclusión (293): ahí el ahorro es pequeño (~40 llamadas); sirve donde la oclusión no tapa (vistas abiertas). Lo que queda en el Partenón (~1.150 llamadas): ~370 piezas pequeñas repartidas en decenas de edificios con 10-17 materiales cada uno (fundirlas ya se probó en 309 n.º 3: 1-2 %). 219: el Ágora entra como sitio (no es un «place»: se usa AG), «Dibujo (ms)» pasa a ser por fotograma (antes era por llamada a render, y hay varias por imagen), columnas nuevas «Fotograma del juego (ms)» (toda la función frame) y dibujos por imagen, y la tabla de ajustes enseña también fotograma y gráfica.
- v380 (5/12) Tercera prueba del mini-PC, ya con la columna nueva: en el Ágora 70 ms de fotograma del juego de los que solo 29 son dibujo (≈40 ms de lógica; 20-23 ms en los otros sitios), y la gráfica 13-34 ms. Perfilado aquí en el Ágora (El mercado del Ágora): fuera del dibujo, npcStep ~7 ms por imagen (casi todo isFree, 9 llamadas a resolve cada una), terreno 5-9 ms, recolección de basura ~6 ms, seal2 3 ms, y muchos ganchos de ~1 ms. Cambios: (1) 120 npcStep: si el personaje sigue donde lo dejó el último paso, no se vuelve a comprobar ese sitio (u.npX/npZ): la mitad de las consultas (npcStep 7 → 3,3 ms). (2) 043, bucle de paseantes: los que están lejos de la cámara (bajo 60 m, medio 90 m, alto 140 m; WLOD) se mueven cada 4/3/2 imágenes con el tiempo acumulado (máx. 0,25 s), escalonados por índice; en el Ágora casi todos están cerca, así que ahí ayuda poco y sobre todo en el resto de la ciudad. (3) 100 seal2Tick: con el tope de 2 ms (equipos modestos, 258) avanza en imágenes alternas. Medido en el navegador sin gráfica, en el Ágora: función frame 89 → 64 ms por imagen y recolección de basura 6 → 1 ms (incluye la variación del dibujo por software; no es la cifra del mini-PC).
- v381 (5/12) Cuarta prueba del mini-PC: el fotograma del juego baja (Ágora 70,5 → 62 ms, Pnyx 43,7 → 34,9, Liceo 28,4 → 24,8; seal2 de 4-6 a 1,4 ms) pero las imágenes/s casi no cambian (Ágora 10,3 → 9,4; Pnyx 13,6 → 13,2; Liceo 25,8 → 26,2). En ese equipo el tiempo entre imágenes ≈ fotograma del juego + gráfica (Ágora 62+41≈106 ms; Pireo 34+23≈65; Liceo 25+13≈38): procesador y gráfica no se solapan, así que hay que bajar las dos cosas (las llamadas de dibujo pesan en ambas). Probado aquí en el Ágora: bajar BP.K de 60 a 16 (55 → 15 figuras de Blender) casi no cambia la función frame (70,5 → 69,2 ms): las personas de Blender no son el problema. scene.updateMatrixWorld 10-12 ms: ~10.000 nodos recorridos, sobre todo 94 grupos de edificios. Cambio: 279 k11Hash daba por «móvil» cualquier grupo con un rótulo (sprite) y así los edificios con nombre no se congelaban nunca; ahora solo cuenta el rótulo si cuelga de una persona (legs/arms/npb). Aquí no se puede medir el efecto: el congelador revisa 350 grupos por imagen y necesita 3 vueltas, y el navegador sin gráfica va a ~1,5 imágenes/s; en el mini-PC, a ~10, tarda segundos. Pendiente: en el Ágora ~420 de ~1.400 llamadas son figuras de piezas (paseantes entre el límite de Blender y las figuras planas, y personajes fijos aún sin figura de Blender) y ~240 cajitas.
- v382 (5/12) Revisión del modo Roma tras las pruebas del mini-PC: casi todo lo de v378-v381 es código común y ya valía en Roma (detección de gráfica modesta 099/258, guía 157, k9Bench 274, figuras lejanas 340, caminantes lejanos a saltos 043 —los de Roma están en `walkers`—, npcStep 120, seal2 100, congelador 279; updateRome 031 solo anima lo cercano). Dos ajustes: (1) 219 rndStations en Roma cogía el Foro de Augusto con /^foro/; ahora mide en la plaza del Foro Romano (Rostra + 25 m), el equivalente del Ágora: estaciones Foro Romano, Anfiteatro Flavio, Palatino, Panteón, Clivus Capitolinus, Isla Tiberina. (2) 174 agFountain recorría cada fotograma todo ATR y todos los PLACES (en Roma, cientos de lacus; ~1 ms por imagen en un equipo rápido): resultado guardado 0,4 s. Perfil del Foro Romano aquí: nada propio de Roma destaca; npcStep ~2 ms y floorAt desde isFree ~1,8 ms, comunes a los dos modos.
- v383 (5/12) Optimización 6 (341, ya subida en d2a5ca0), Gráficos 10 (342) y Jugabilidad 11 (343). **Gráficos 10:** G1 trama (Bayer 4×4) en los 12 m finales del límite de figuras lejanas, envolviendo `ffMat`; G2/G6 mapa de edad y suciedad (`G10.age`, DataTexture 256², R = años/200, G = suciedad) sobre `mfxU().uAge/uAgeB`, que 181 usa para regueros, mármol amarillento y salpicaduras al pie; G7 variedad de tejas (tono por tejado, rotas, remiendos, musgo) en la rama `tile` de 181; G3 humo de cocina a las horas de comer (ariston/deipnon; prandium/cena desde ~15 h; mañanas de invierno) desde casas de `EDD.refs`; G4 ríos por estación (`calNow().mo`): turbios en invierno, los pequeños casi secos en verano; G5 `uTint` en IMP/IMB con el color del sol y del cielo; G8 motas a contraluz (Points pegados a la cámara) con sol bajo y de cara; G9 velario del Anfiteatro Flavio (anillo de 3 aros, gajos crema/ocre/rojo, se despliega 9-17,5 h sin lluvia en 30 s) y sombra de color bajo los toldos de los puestos (envoltura de `placeModules` con prefijo K2_puesto); G10 estatuas con pintura más apagada según la edad del lugar (copia del material `stPaint2` con `uPaint` ×0,72/×0,42). G2, G6 y G7 van en MFX: **no se ven en el modo ligero**. `g10Report()`. **Jugabilidad 11** (prefijo `jx`, estado `state.j11`): J1 hospitalidad (sýmbolon / tessera hospitalis; la otra mitad aparece al llegar al siguiente destino), J2 ronda con el agoránomo/edil (3 casos al día), J3 groma y chorobates (Roma, Ara Pacis) / gnomon en la Pnyx con la sombra real (`SUNDIR`), J4 ruta del trigo (Ponto → Pireo; Alejandría → Ostia → Emporio), J5 modos musicales con la escala sonando (WebAudio), J6 crónica de testigos (caballo en el ágora; incendio del año 80), J8 modo explorador (oculta plano, minimapa, brújula y rótulos de zona; «Preguntar» a alguien a <8 m; recorrido frente a línea recta), J9 préstamos (Pasión / argentarius, 10 % o 5 % con 2 favores, aviso y mala fama si no pagas), J10 reto diario de 5 min sembrado por la fecha real, con grupo; `pdData` lleva `grupo` y `retos`, y el Panel de clase suma por grupos. Tablón de retos junto a los Epónimos / Miliario. `jx11Report()`.
- v384 (6/12) **Personajes 9: «terracota viva»** (344 datos, 345 código, prefijo `p9`, objeto `PJ9` —`P9` ya existía en 234—). Todo sobre la figura de una malla: envoltura de `bp1Mat` (programa `bp1p9`, uno para todos) y, en `p8Reg`, una copia del material por persona (`p8Clone` + uniformes propios `uF9 uF9E uS9 uH9 uA9 uR9 uC9 uD9 uE9L uE9R`). **Caras:** 20 nuevas de MakeHuman (`herramientas/blender/caras_nuevas.py` → `modelos/caras_nuevas.bin`, int8 [20][33][29][23][3], 1 cm, amp 3 cm; fichas en `modelos/caras_nuevas.json` y 344 `CN9`; galería `herramientas/blender/caras_nuevas.jpg`, `caras_nuevas_galeria.py`). Se cargan como `datos/carasn.txt` (etiqueta `carasn`, perezosa) a una DataTexture RGBA (q+128) leída en el sombreador de vértices (trilineal: bilineal del hardware dentro de cada corte + 2 lecturas en z) antes del esqueleto, con normal corregida por diferencias centradas (h 9 mm, ×0,75: con h pequeño salían bandas en los planos de la rejilla). Ancla por tipo = punta de la nariz − `CN9.nose[sexo]` (`p9Eye`). Sin textura en vértices (`maxVertexTextures` 0) no hay caras, el resto sí. Solo de cerca (<14 m, `onBeforeRender`). Reparto: ~42 % cara nueva (60 % de los mayores; el verista solo en mayores), el resto una mezcla suave (0,2-0,45) de otra: no hay dos iguales; niños con niño/niña o, junto a un adulto, su cara al 50 % y su piel y pelo. Barba: larga, bigote (britanos, César BG V 14), afeitada (Roma 80 d.C.: 75 % de los tipos con barba sin cara extranjera) moviendo los vértices de pelo hacia dentro y pintándolos de piel. Arrugas por edad, 4 cicatrices (ceja, mejilla, nariz rota en vértices, quemadura), gesto en reposo. **Ojos:** la marca (0,1,1) la llevan también telas sin teñir, así que el centro de ojos de `p8Eyes` solo salía bien en el ciudadano: `p9EyeFix` corrige `uEL/uER/uEY` de 339 (la mirada de 339 giraba mal en los demás tipos) y los ojos se pintan con iris, pupila y brillo. **Estilo:** pigmentos de época (los colores de ropa se acercan un 45 % al más próximo), luz en escalones calculada sobre `vLightFront` (sin la máscara de sombra: con ella se reforzaba el acné), grano de barro, perfil oscuro por fresnel <16 m, retratos de diálogo con acabado de barro (`dlvPutPor`), esferas de sueño de figuras rojas / pintura pompeyana (`buildSpheres`). **Ropa:** atributo `hem9` (distancia por la superficie al borde de cada pieza, Dijkstra sobre vértices soldados, una vez por tipo, ~150 ms en total; 0 = sin dato) → cenefas en Atenas (55 % de los no trabajadores; color propio para los personajes con nombre de `npcObjs`) y toga praetexta púrpura solo en niños togados; la toga es tela sin teñir (r=0) y cuenta como ropa lejos de los ojos. Tejido (sarga, lino, basto; <3,2 m), desgaste y remiendos, color comido por el sol (trabajadores), luto 1,8 % (manto oscuro / toga pulla), mojado con lluvia (`WXS.rain`), fiesta (`festOfDay`): más color y coronas. Calzado pintado: descalzo, sandalias, cerrado (calcei, zuecos de esclavo: Catón Agr. 59), calceus negro si lleva latus clavus. Objetos: fíbulas, pilos, pétaso, aríbalo y estrígilo, bolsa, corona, aro de niño, tabas. **Cuerpo y vida:** complexión (escala de `spine` con contraescala en `neck`), respiración, balanceo de cadera, poses de espera mezclando los clips del propio modelo (`solemne`, `hablar`, `agachado`), lluvia que encoge, pares que se paran a hablar (se giran, cabeza hacia el otro, turnos de 3-7 s) y niños que juegan a las tabas; ficha de vida en `bark` (nombre, oficio, barrio, origen según la cara; recuerda las charlas en `state.p9m` y las deudas vencidas de J9). `p9Report()`. **No hecho** (dicho a quien lo pidió): estilos de himation, balteus/umbo de la toga y peplos frente a quitón jonio (necesitan geometría nueva en Blender); vuelo de la ropa por velocidad; bebés; dedos (el esqueleto no tiene); grupos que andan juntos; rutinas nuevas; animales con dueño; atlas único e impostores lejanos regenerados con el nuevo acabado; las 40 caras antiguas (224) siguen solo en las figuras por piezas. Medir en el mini-PC. Nota: `p8Hash` (339) da valores casi iguales para claves que solo cambian en la última letra; en 345 se usa `p9Rnd` (con mezcla final).
- v385 (6/12) **Personajes 10: lo que faltaba de v384** (346, prefijo `p10`, objeto `PJ10`, `p10Report()`). **Prendas** colgadas de los huesos (`p10Hang`: inversa del hueso en el mundo · figura en el mundo, al registrarse; con `boneInverses` salían metidas en el cuerpo) y a la medida de cada tipo (`p10Hit`: rayo contra los triángulos de la malla en reposo; la rejilla de vértices era demasiado rala): toga con balteus (cinta del hombro izquierdo a la cadera derecha) y umbo (Quintiliano XI 3, 137-140) en togados y senex, oscura si hay luto; Atenas, mujeres: 40 % peplo de lana (dos fíbulas; el apoptygma lo hace 345 en el sombreador con `uW9.w`: abultado y línea ondulada a 1,13 m, sutil) y el resto quitón jonio con botones dorados en el brazo (Heródoto V 87-88); 30 % de los jóvenes con clámide, 60 % oscura (Filóstrato VS 550). **Bebés** fajados (Platón, Leyes 789e; Sorano II 14) en el 6 % de las mujeres sin hidria ni cesta: bulto con fajas y cabeza, y brazos orientados con `p10Aim` (gira el hueso para que su hijo apunte a una dirección en el espacio de la figura: no depende de los ejes de cada esqueleto). **Manos:** 345 cierra los dedos en el sombreador (vértices de piel de la mano girados en torno a los nudillos, `uG9`; datos de muñeca/palma de `p9Hands`): 0,3 relajada, 1 con cesta, bebé; 0,9 con aríbalo. **Ropa que vuela** al andar (`uW9`: amplitud y fase del clip de andar). **Grupos:** los niños siguen a su madre o padre y ~15 % de los adultos a un conocido que pasa (se forman cada 5 s; al lado y algo detrás; se deshacen a >30 m; copian las esperas). **Rutinas:** mañana ×1,12 y más charlas, siesta de verano 13-16 h (×0,82 y descansos de 15-45 s; meridiatio, Suetonio Aug. 78), tarde ×1,15. **Perros con dueño** (5-7 % de adultos, máx. 5 a la vez, aparecen a <40 m, se van a >70 m; `animal('dog')`). **Caras:** las 40 de 224 se calculan al cargar con `fvMove` y van a la misma textura (`P9_ALL`, 60 caras, 33×60 filas) y a la ficha (orígenes en `P10_ORIG`). **Rendimiento:** en modo ligero, un solo atlas 2048² (512 por tipo, UV reasignadas en la plantilla y en la aligerada); las hojas de impostores se repintan con el acabado nuevo, una cada 3 s. Probado sin ventana en ágora y foro (bebés, toga, grupos 6 en Roma; en el ágora de prueba no andaba nadie cerca). Pendiente: medir en el mini-PC; la clámide no se ha visto de espaldas en las capturas.
- v386 (6/12) **Quinta prueba del mini-PC** (N100, modo ligero, nivel bajo; probablemente con v384/v385): peor que la cuarta (v381): Ágora 9,4 → 7,7 imágenes/s, Partenón 11 → 9,1, Liceo 26 → 20; fotograma del juego Ágora 62 → 71 ms, dibujo 29 → 39 ms con menos llamadas (1.152), gráfica 41 → 49 ms; seal2 otra vez con picos (Dípilon 4,2 ms de media, 20 picos >8 ms; Liceo 29). Ningún ajuste de la tabla ayuda (resolución, sombras, menos personas): el límite son las llamadas y lo que cuesta cada una. Cambios: (1) 100 `seal2Count`/`seal2Dyn`: para decidir si hay construcciones nuevas ya no cuenta lo que va y viene solo (palomas `avn`, perros, gente, Points, Sprites, líneas): las palomas que aparecían y desaparecían relanzaban el sellado entero cada 30 s. (2) 347_menos_llamadas (`p11`, `PJ11`, `p11Report`): las mallas con varios materiales se rehacen (copia por geometría + materiales, `toNonIndexed`) con las caras del mismo material juntas, y los de color liso (sin textura, opacos, sin `onBeforeCompile` propio, sin emisión, fuera de `ROLE_MAT/WHITE_ROLE/TERR_MATS/CROP.mats/GR`) en un material blanco con color en vértices; en el Ágora 518 → 384 llamadas de esas mallas (los mármoles con textura y sombreador de MFX no se pueden juntar), en toda la ciudad 2.552 → 1.322 grupos. Modo ligero: palomas y gorriones posados a >22 m (volando, >60 m) sin dibujar (cada paloma son 2-3 llamadas). (3) 346: en modo ligero las figuras con la malla aligerada vuelven al material común de su tipo (`Q.m0`; el de cada persona es `Q.m1`) para que se dibujen seguidas sin volver a subir todos los uniformes (Ágora: 32 lejanas con 21 materiales); las prendas no se mueven en esas. El repintado de las figuras lejanas espera 75 s (caía en la medición del Ágora: 2,8 dibujos por imagen). (4) Arreglo de v385: al quitar `p10Ring` se borró `P10G` y el balteus y la clámide fallaban (capturado, sin prenda). Aquí, en el Ágora de la prueba: 1.079 → ~1.030 llamadas con las palomas que tocaban; no se puede medir la gráfica: repetir la prueba en el mini-PC.
- v387 (6/12) **Prueba de rendimiento desde la pantalla de inicio** (219, pedido para medir el vuelo de entrada y la carga de los personajes): enlace «Prueba de rendimiento» en la presentación (tras «Un jugador», con los de Cargar partida / Biblioteca) y botón en `#start .startbtns`; Esc → Partida → Prueba hace lo mismo. Guarda `nostos-rend` = época y recarga; al recargar se elige sola esa época (900, línea del `?modo=`), el texto dice «preparada: pulsa Historia o Libre», y desde la carga `rndPoll` (cada 200 ms) apunta la primera vez de cada momento (`RND.tl`: marcas de `PROF.marks`, botones activos, por tipo de personaje el modelo por piezas, el de una malla, la versión aligerada y las figuras lejanas; variantes; BP.ready; BPH; caras nuevas; primera y 40 personas con el acabado nuevo; aves; atlas único; vuelo empieza/termina). Con la prueba preparada `vueloOK` da siempre sí; tras pulsar Historia/Libre se espera el vuelo (hasta 90 s, por el cuadro del nombre), se mide entero con `rndMeasure(ms,until)` (nuevo parámetro; `RND.meas` activa los medidores de fotograma y dibujo) y luego `rndRun` como antes. El informe añade «Carga» (s desde que se abrió y desde que se pulsó) y «Vuelo de entrada» (duración, FPS, fotograma, dibujo, gráfica, llamadas, funciones lentas); en los datos, `carga` y `vuelo`. Probado sin ventana de principio a fin (informe descargado; aquí el vuelo llega al tope de 120 s a ~1 imagen/s).
- v388 (6/12) **Quinto informe del mini-PC** (Ágora 8,3 imágenes/s, Liceo 17,3; ningún ajuste ayudaba; seal2Tick 3-4 ms de media con picos de 13-18 ms en todos los sitios). Causa: el sellado de paredes (100) no se relanzaba, es que **la primera pasada no terminaba nunca**: 16.564 piezas candidatas de toda la ciudad con tope de 2-3 ms. Ahora va **por zonas**: `seal2Cands(cen)` solo recoge piezas a `SEAL2_R`=150 m del jugador (descarte previo por la posición antes de clonar matrices; sin `scene.updateMatrixWorld(true)`, ya están al día del último dibujo) y cuando el jugador se aleja `SEAL2_STEP`=70 m del centro de la última pasada se hace otra (solo con piezas no vistas, el `SEAL2.known` de 259); `SEAL2.zones`. Durante el vuelo de entrada el tope es el de partida, no 40 ms. 320 usaba otra cuenta para `SEAL2.nch` (sin `seal2Dyn`): ahora `seal2Count()`. Prueba (219): el vuelo no se medía porque se esperaba `ui==='play'`, que llega al acabar el vuelo; ahora espera a «pulsado Historia / Libre» y luego a `VUELO.on`, y antes de los sitios espera a `ui==='play'`; el informe dice el estado del sellado (pasadas, zonas, muros). Medido sin pantalla: sellado terminado en 5 zonas, seal2Tick fuera de la lista del Ágora; vuelo medido.
- v389 (6/12) **Sexto informe del mini-PC**: el sellado por zonas funciona (seal2Tick 0,1-0,6 ms de media, antes 3-4; 8 zonas, 76 muros) y el vuelo de entrada ya se mide (31 s, 12,1 imágenes/s, 1.130 llamadas). Imágenes/s casi iguales (Ágora 7, Liceo 20,3): lo que queda es dibujo y gráfica. Encontrado sin pantalla en el Ágora: three r128 sube con `texImage2D` la textura de huesos (16×16 en coma flotante) de cada esqueleto en cada imagen (~116 por imagen aquí, ~180 en el mini-PC). 347 §3: `THREE.Skeleton.prototype.update` envuelto; en modo ligero (`SKT.on`) el esqueleto de una persona a más de 15 m se actualiza una imagen de cada dos y a más de 35 m una de cada tres, con desfase aleatorio por esqueleto; `p11Report2()`, también en el informe de la prueba. Medido: 1.396 → 619 subidas en 10 s.
- v390 (6/12) **Prueba de rendimiento: mecánicas** (348, pedido: «el barco, volar, visitar diferentes mapas y otras cosas que puedan necesitar optimización»). Tras los sitios y antes del informe (envuelve `rndReport`), `rmRun()` recorre 13 mecánicas desde el Ágora/Foro: correr por la ciudad, galope (`mountHorse`), alas de Dédalo a 60 m (`FLY.on`), Pegaso a 250 m (crea `PEGR.g` como `pegrToggle`), barca en el primer tramo de mar abierto (`swBoard` + `rmSea`→`swEnterSeg`), buceo (`SW.swim`, `SW.diveHold`), llegada a 4 destinos (`czGoDest`; Esparta, Corinto, Delfos, Creta / Pompeya, Ostia, Alejandría, Cartago), Inframundo (`buildInf`), noche (h=22) y tormenta (`wxz().man`). Cada una: 3 s de «entrada» (peor fotograma = tirón de construir) y 7 s moviéndose sola (`keys.w`, con `czSteer` a pie, en círculo volando o en barca). Mientras dura, `save` no guarda (`RM.on`); `rmReset` lo devuelve todo (posición, hora, tiempo, caballo, alas, barca). Informe: tabla «Mecánicas», sus funciones lentas, capturas y `mecanicas` en los datos; aviso «unos 8 minutos». QA: `rmRun`, `RM`. Sin pantalla: las 13 funcionan (~220 s) y el jugador acaba en el Ágora con ui='play'.
- v391 (6/12) **Séptimo informe del mini-PC** (el primero con mecánicas). Ágora 12,6 imágenes/s (antes 7; el «Como está ahora» del mismo informe da 8). Mecánicas: galope 9,7, alas 10,1, Pegaso 10,5, barca 16,5, buceo 11,7, destinos 22-26, Inframundo 20,3, noche 9,3. Tirones de entrada: Inframundo 6,7 s (`buildInf` de golpe), noche 3,4 s, Esparta 3,2 s, barca 0,9 s. Raro: «Corriendo» y «Tormenta» (y el ajuste «Todo junto») salen con 40-45 imágenes/s y 0 ms de dibujo: el fotograma no dibujaba. Sin pantalla no se reproduce (ningún error, se dibuja siempre; al anochecer no hay sombreadores nuevos ni más trabajo del procesador). Hipótesis: Windows reinicia la tarjeta tras un tirón largo (la «Tormenta» va justo después de la noche) y three no dibuja con el contexto perdido. Diagnóstico añadido a la prueba (219/348): errores del fotograma y de la página con el paso en que ocurren (`rndErr`, `RND.errAt`, tabla «Errores durante la prueba»), pérdidas y recuperaciones del contexto WebGL (`RND.ctx`, sección «Contexto gráfico», nota en la mecánica afectada) y sombreadores nuevos por mecánica (`programasNuevos`).
- v392 (6/12) **Cántaros flotantes y guía sobre el vuelo.** (1) Quien lleva carga y tiene modelo de Blender recibía dos copias: la buena, pegada al hueso (`bpProp`, 196: hidria en la cabeza, ánfora en la clavícula) y otra que ponía 308 en la raíz del modelo a una altura fija (hidria a 1,86 m, ánfora a 1,55 m de lado), que no seguía a la persona y se veía flotando. 308 ahora usa `madCarry` (hueso; la cesta de mano, en la mano derecha) y `madRecarry` la vuelve a poner si cambia el esqueleto (`bp1Convert` 269, `p8Reswap` 339). 339 no añade otra hidria o cesta al azar a quien ya lleva su carga. Comprobado sin pantalla: una sola pieza por persona, hidria apoyada en la cabeza (base a 1,65 m, cabeza a 1,44 m) y ánfora al hombro. (2) Lisias / Gaya (157) empezaba a hablar justo al cerrar la ficha del personaje, un instante antes del despegue, y su texto salía sobre el vuelo del pájaro (227). Ahora `obStart` espera mientras `VUELO.on` o `VUELO.wait>0`; además `body.vuelo #obSub` se oculta y su tiempo no corre durante el vuelo. Comprobado: durante el vuelo nada; al aterrizar, la ficha y después Lisias.
- (6/12, sin versión nueva) **Octavo informe del mini-PC.** Sin errores ni pérdidas de contexto; «Corriendo» y «Tormenta» ya miden de verdad (9,5 y 7,1 imágenes/s), así que el «dibujo 0 ms» del séptimo fue pasajero. Ágora 8,5; Partenón 9,7; Pireo 12,7; Dípilon 14,7; Pnyx 13,9; Liceo 19,3; Delfos 27; Inframundo: tirón de 3,4 s y 27 sombreadores nuevos. La resolución ×0,75 apenas cambia nada: el límite son las llamadas de dibujo (1.100) y la geometría (2,7 M de triángulos). Desglose medido sin pantalla en el Ágora (enganchando `renderBufferDirect`): 360-480 llamadas de piezas sueltas sin fundir (edificios y puestos de cajas, muchos a más de 150 m), ~260 de instancias de casas (1,46 M de triángulos en las instancias, solo 0,27 M en la vista), ~100 de aves (242, MeshStandard), 53 de personas con esqueleto (600 k triángulos; el modelo completo de 14-16 k a menos de 18 m), terreno 11-12 trozos de 31 k, 25-57 rótulos. Las figuras de piezas lejanas ya las aparta 340 (FL, por capa). Con esto se ha escrito el plan para llegar a 30 fps en todo (documento «Nóstos a 30 fps: plan de optimización», https://claude.ai/artifact/NdnYsgyy1ANVcY4DGDMkaS): fases 0 medir, 1 llamadas, 2 personas, 3 geometría y gráfica, 4 JavaScript, 5 tirones, 6 regulador automático, cada una con su puerta medida en el mini-PC.
- v393 (6/12) **Los canteros (349_canteros.js), en los dos modos.** Un maestro de obras junto al Cerámico (Sosicles, Atenas, entrar es gratis) o un *magister* de collegium junto al Emporio (Tiberio Claudio Eutiques, Roma, cuota de 10 sestercios) te mete en el oficio y te da un pico (barra de objetos; E o R cerca de una veta). Vetas: 8 en la cantera de 082 y 8 en cimas de cerros a 300–1500 m (piedra del lugar: mármol del Pentélico, del Himeto y poros / travertino y toba; arcilla; malaquita; hierro; galena), una vez al día cada una, +1 si el toro va contigo y a veces +1 con el rango alto. Taller: sillar (2 piedra), 4 ladrillos (2 arcilla), bronce (3 cobre + 1 estaño comprado al maestro), hierro, plomo. Solar al lado del maestro: altar, banco, horno, pilón con caño de plomo, pedestal y, con horno y pedestal, el **toro de bronce** (crbQuad 'toro' con bronce, o herSimple hasta que carga). Con el toro hecho aparecen hasta 7 gotas de **ícor** en templos (a menos de 2,6 km); con todas se le vierte en la vena (como a Talos, Apolonio IV) y despierta: te sigue o se queda en el solar. Diálogo «¿Cómo era esto de verdad?» separa lo histórico (collegia, *lapidarii*, cuadrillas atenienses por contrato, Laurio, estaño de lejos) de lo simplificado (nadie picaba cobre por los cerros; el bronce real es 1:9). Por qué un toro y no Talos: Talos ya está en Creta; los toros de bronce de Hefesto (los de Eetes, Apolonio III; Ovidio VII) son la otra criatura de bronce del mito que se despierta y se doma. Prueba: `ctz/ctJoin/ctMine/ctMake/ctBuild/ctIcorTake/ctWake/ctReport` en QA, ciclo completo sin errores en Atenas y Roma; arreglos: `ctWake` exigía ícor sin comprobar que hubiera toro y gotas (despertaba con 0/0), y el letrero seguía diciendo «dormido».
- v394 (6/12) **Plan de 30 fps: fase 0 y primera parte de la fase 1.** Plan: https://claude.ai/artifact/NdnYsgyy1ANVcY4DGDMkaS. (F0) `350_medir_bien.js`: al final de cada medida de la prueba de rendimiento (sitios y mecánicas) se cuenta un fotograma real llamada a llamada (`f0Break`, gancho en `renderBufferDirect` entre dos requestAnimationFrame) y se reparte por sistema: sombras, terreno, casas y muros (instancias), vegetación, piezas ya fundidas, piezas sueltas de cerca y a más de 120 m, personas, aves, rótulos, partículas; sale en el informe como tabla «Llamadas de dibujo por sistema» (219). Esc → Partida → «Prueba de rendimiento completa» (unos 25 min): hasta 14 sitios de la ciudad (los más separados entre sí) y la llegada a todos los destinos (`rndStations`/`rmDests` envueltas; marca `nostos-rend-larga`, se borra al acabar). Prueba sin pantalla `herramientas/pruebas/llamadas.js` (en `todo.sh --navegador --rendimiento`): nivel bajo (`LIGERO=1` en `qa_visual/page.js`, que además acepta `PUERTO`), tres primeros sitios de la prueba, cuatro direcciones, falla si el total sube más de un 15 % sobre `llamadas_<modo>.json`. Ojo: en el navegador sin pantalla el total depende mucho de cuánto tiempo lleva el mundo asentándose (Ágora: 2.300 a los 40 s, 960-1.300 a los 110 s); para comparar versiones, `git worktree` de la anterior servido en otro puerto y las dos con la misma espera. (F1) Medido por sistema en el Ágora (nivel bajo): (a) `351_aves_en_una_malla.js`: cada ave de Blender eran 7 piezas MeshStandard (50 aves = 100-200 llamadas); en los niveles bajo y medio, una InstancedMesh Lambert por tipo y color, con el color por vértice (material × colores de vértice) y las alas girando en el sombreador sobre su bisagra con el ángulo que ya les pone el código (W.I/W.D menos el de reposo; comprobado vértice a vértice: 0,0 mm); las piezas originales a capa 0; no se dibujan a más de 400 m. Aves: 5 llamadas. Se pierde el picoteo de la cabeza de las palomas. `?avi=0` lo apaga. (b) Antorchas de 003: de día se dibujaban con opacidad 0 (60 llamadas en el Ágora); ahora `visible=night>0.01` (003 y 207). (c) `352_estatuas_fundidas.js`: estatuas de piezas fuera del radio de las de Blender, fundidas por casillas de 96 m con `mg6Build` (se deshacen a menos de 60 m, si 340 las aparta o devuelve, o si se mueven); en el Ágora 38 piezas → 5 mallas. `?stf=0`. (d) 341 (O2): radio de fundido de 130 a 230 m (se deshace a 290 en vez de 190); un grupo que se mueve ya no estropea toda su casilla (se apunta en `MG6.mv` y se rehace sin él al momento); la cola se recalcula cada 5 s cuando está vacía (lo que 113 vuelve a meter en la escena no se fundía hasta moverte 60 m); `MG6.claim` evita que un grupo esté en dos casillas. Probado y descartado: fundir lo lejano (300-1.400 m) en casillas de 200 m: en el Ágora no bajaba nada (960 → 960) y alguna casilla tardaba 25 ms en hacerse. Lo que queda en el Ágora (nivel bajo, sin pantalla): personas 300-480 llamadas (figuras de piezas de cerca: 10-15 llamadas cada una), casas y muros instanciados ~330 (95 de ellas con 1-2 copias), piezas sueltas lejanas ~250-380. Diagnóstico: `__d.QA().f0Why(grupo)` dice por qué un grupo no está fundido. Siguiente: que el mini-PC pase la prueba completa.
- v395 (6/12) **Plan de 30 fps: fase 1, segunda parte (a partir del informe 9 del mini-PC, prueba completa).** Informe: Ágora 7,5 fps y 1.037 llamadas; la columna «casas y muros (instancias)» subía sin parar durante la prueba (Ágora 389 al empezar → 1.379 de noche en el Ágora al acabar, ~1.150 en cada destino): una fuga. Causas, reproducidas sin pantalla con 60 destinos y vuelta al Ágora: (1) 320 (memoria) pone en la forma de cada InstancedMesh la esfera de todas sus copias ya colocadas (centro a 11-17 km del origen) y 291 (`dcImSphere`) la sumaba como si fuera la de una sola copia → radio de 12-17 km → nunca se descartaba; ahora usa la esfera de la forma sin colocar (`E.ls`). (2) Las InstancedMesh que cambian a menudo (`E.dyn`) quedaban dibujándose siempre; ahora se apartan si quedan más allá de la niebla (`dcFogFar()`, esfera rehecha como mucho cada segundo). (3) Las InstancedMesh con 0 copias gastaban igual una llamada (three r128 no lo mira): ahora se apartan. Tras 60 destinos, el Ágora pasa de +106 a +33 llamadas instanciadas (lo que sube es 259 convirtiendo grupos del Ágora). (4) 341 O1 (figuras de una malla) solo miraba las figuras hijas directas de la escena: las de puestos, callejuelas, escenas y estatuas de personas (dentro de grupos) seguían con 13-21 piezas. Ahora se apuntan al crearse (`makePerson` envuelto, `FF.reg`), entran las de menos de 650 m ordenadas de cerca a lejos (antes se repartía entre ~1.900 de todo el mapa y tardaban minutos), y se hacen hasta 6 por imagen o 3 ms. (5) 352: también las estatuas dentro de grupos (posición del mundo; `mg6Valid` vigila las anidadas por `matrixWorld`), piezas de hasta 2.000 vértices (`MG6.maxV`), solo las que comparten materiales con su casilla (si no, mejor la copia de una malla de 341, y 341 no toca las que 352 ya tiene: `MG6.claim`); y 341 ya no deshace a más de 290 m las casillas de estatuas (352 las rehacía cada 1,2 s). (6) 350: si el fotograma del desglose tarda más de 3 s, se repite (Partenón y Liceo salían a 0). Sondas: `__d.QA().FF`, `ffEligible`, `ffList`, `czGoDest`, `ISL()`, `FREE`.
- v396 (7/12) **Plan de 30 fps: triángulos de las personas (informe 10 del mini-PC).** El informe 10 confirma la fuga arreglada (destinos ~240 llamadas en vez de ~1.250, de ~10 a ~20 fps; el Ágora 8,5 fps, 1.002 llamadas). En el Ágora las personas eran 1,6 millones de triángulos. (1) 341: a más de 70 m, la copia de una malla de cada figura pasa a una versión simplificada (`ffDec`: vértices juntados en cubitos de 6 cm; ×3,3 menos triángulos, `FF.tri`). (2) 269: en el nivel bajo, la figura de Blender completa (~15.000 triángulos) solo a menos de 10 m (antes 18). (3) 308 reescribía `npbTick` y se perdía el envoltorio de 279 que pone la versión aligerada a los personajes quietos de Blender: siempre iban con la completa, también a 44 m. Ahora es `k11NpbLod()` y se engancha también después de 308 (10 m en el nivel bajo). Sin pantalla, Ágora: 2.340k → 1.760k triángulos.
- v397 (7/12) **Plan de 30 fps: casas y muros instanciados, fundidos por zonas (353).** Las casas, muros y piezas repetidas de Blender (005) son una InstancedMesh por pieza y por celda de 420 m (en el Ágora ~140 llamadas con solo ~17 materiales). En los niveles bajo y medio, 353 funde lo cercano en una malla por material (y sombra) por zona de 1.260 m: las copias ya colocadas, con el tinte de cada casa en los vértices y la base de cada casa en `aBase` (la humedad de 217). Se construye poco a poco (~4 ms por imagen) y aparta las originales con `lySet(im,4)`. Choques resueltos: 264 aparta y devuelve copias sueltas al cambiar de casa detallada (se reescriben solo esas copias); 043 enciende y apaga mallas por distancia (sus copias se pliegan en un punto y vuelven); 311 reparte las piezas pesadas entre cerca y lejos cada medio segundo (se quedan fuera); las versiones lejanas de 043 (`near>0`) y la vegetación, fuera. Zonas de 420 m apenas bajaban (956 → 937 llamadas en el Ágora): ya era una llamada por material y celda. Coste: ~0,9–1,5 millones de vértices más en memoria y algo más de triángulos (lo fundido no se descarta pieza a pieza). `?zf=0` lo apaga, `?zfs=` cambia el tamaño de zona; sonda `__d.QA().zfReport()`.
- v398 **Informe 11 del mini-PC (con `?zf=0`, es decir, como v396).** Ágora 8,5 → 9,9 fps (gráfica 44 → 29 ms; 2.792k → 1.653k triángulos), Pnyx 11,8 → 17, Academia 18,3 → 26,6, Liceo 14 → 18,3, Hálade 11,8 → 15,2, Melítide 11,1 → 17,8; Pireo 16,4 → 13,8 y Diocares 15,5 → 13 (gráfica más alta: por revisar). En el Ágora, dibujo 33 ms (886 llamadas, ~37 µs por llamada) y gráfica 29 ms (~17 µs por mil triángulos): 353 quita ~140 llamadas (~5 ms) y añade ~270k triángulos (~5 ms), así que hace falta la prueba con la fusión encendida. 219: el informe apunta la dirección y si la fusión está encendida (`casasFundidas`).
- v399 **Informe 12 del mini-PC (con la fusión de 353) frente al 11 (sin ella): la fusión pierde.** Llamadas en el Ágora 886 → 728, pero fps 9,9 → 8,8; Academia 26,6 → 15,6; Liceo 18,3 → 10; Pnyx 17 → 10,7; Cinosarges 15,9 → 8,3 (gráfica del Liceo 16,5 → 34,8 ms). En esta gráfica (Intel N100) pesan más los triángulos y vértices que las llamadas. 353 queda apagado (`?zf=1` lo enciende). Siguiente: menos triángulos (casas instanciadas ~0,8 M en el Ágora, piezas sueltas lejanas), no menos llamadas a costa de triángulos.
- v400 (8/12) **Plan de 30 fps, fase 3 adelantada (la fase 1 sigue sin cumplir su puerta): casas y muros lejanos más sencillos (354).** Medido en el Ágora: las piezas instanciadas son ya sencillas (casi todas de menos de 300 triángulos y grandes: la regla de tamaño de 291 no quitaría casi nada), pero son ~16.000 copias, y unos dos tercios de sus ~0,8 M triángulos están en grupos (InstancedMesh por pieza y celda de 420 m) cuya copia más cercana queda a más de 180 m. A esos grupos enteros 354 les cambia la geometría por una versión simplificada de la pieza (`hlDec`: vértices juntados en cubitos de 1/10 de su tamaño, sin mezclar caras de orientación distinta; la esfera del grupo se conserva), sin ninguna llamada más; vuelve la completa a menos de 155 m. Fuera: vegetación y piezas que 311 parte. Sin pantalla (A/B con `?hl=0`): Ágora 1.813k → 1.538k triángulos, Partenón 1.624k → 1.368k, Pireo 1.162k → 1.134k; en las capturas no se nota. `?hl=0` lo apaga; sonda `__d.QA().hlReport()`.
- v401 (9/12) **Informe 13 del mini-PC (v400, sin fusión) y referencia del ordenador (355).** Ágora 9,9 → 11,2 fps (fotograma del juego 63,9 → 53,5 ms; 1.653k → 1.304k triángulos; casas instanciadas 795k → 516k). Pero en los informes 12 y 13 todo el ordenador iba más lento: remar 32 → 13–15 fps, bucear 30 → 14–15, Lesbos 22 → 12–13, con las mismas llamadas y triángulos; y Hálade 15,2 → 5,7 (gráfica 44,5 ms con menos triángulos). Así que el «la fusión pierde» del informe 12 no está probado: por dentro, el fotograma del Ágora con fusión fue 61 ms frente a 63,9 sin ella. 355: la prueba apunta una tarea fija de cálculo al empezar y al terminar (`referenciaCPU`), cuántas veces la ventana se ocultó o perdió el foco (`ventana`) y la batería. Troya salió a 0 en el desglose del 13 (pendiente, como Tebas, Platea y Olimpia en el 10).
- (9/12) Causa de los informes 12 y 13 lentos, según quien hizo la prueba: el mini-PC tenía poca batería y estaba en ahorro de energía. Las pruebas que se comparan, siempre enchufado y sin ahorro (355 apunta la batería).
- v402 (10/12) **Plan de 30 fps: los tres cambios siguientes, cada uno con su interruptor (y `?nuevo=0` apaga los tres).** Niveles bajo y medio.
  - **Terreno por niveles (356, `?tl=0`).** 274 ya partía el terreno cercano en 4×4 trozos y dejaba la malla original sin dibujar (drawRange 0, solo para los rayos). Por eso el informe contaba mal: la fila «terreno» (565k) era esa malla que no se dibuja, y el terreno real salía como «piezas sueltas a más de 120 m». 350 ya cuenta los trozos como terreno y no cuenta lo que tiene drawRange 0. 356 cambia solo los índices de cada trozo (vértices compartidos sin tocar): bloques de 20 celdas con paso 1, 2 o 4 (8 en Roma) según la distancia y el error en metros de cada bloque (tolerancia 0,25 % de la distancia, todo detalle a menos de 120 m), abanico desde el centro y lados cosidos al vecino más fino (sin rendijas; capturas iguales). Sin pantalla: Ágora 293k → 135k triángulos de terreno, Pnyx 178k → 89k, Musas 185k → 117k (en el Ágora 2 llamadas más: cajas un poco mayores). `__d.QA().tnReport()`.
  - **Personas a media distancia (357, `?pm=0`).** A más de 30 m (40 en el medio), la figura de Blender aligerada (~3.200 triángulos) pasa a una de ~885 (vértices juntados; conserva huesos, pesos y UV); vuelve a menos de 25 m. Solo si lleva la aligerada: el cambio de 269/279 sigue igual. Y la copia simplificada de 341 de las figuras de piezas (5.000-7.000 triángulos la fundida) se usa desde 34 m en vez de 70 (`FF.farD`). Sin pantalla, Ágora: ~115-135k triángulos menos. `pmReport()`.
  - **Piezas sueltas lejanas (358, `?ps=0`).** Ya sin el terreno, ~170-200 llamadas de verdad lejanas en el Ágora, pero solo ~40k triángulos: cuesta cada llamada. (La fila del informe usa el origen del objeto; muchas piezas tienen geometría en coordenadas del mundo con origen 0,0.) (1) La fusión por casillas de 341 (MG6) llega a 520 m en vez de 230 (deshace a R+60; `MG6.R`): llamadas lejanas 142 → 101 y 94 → 86 en dos momentos. Queda mucho «pendiente» que MG6 no funde (piezas de >400 vértices, multimaterial, con nombre o `k11t`): por revisar. (2) No se dibuja lo que mide menos de 0,75 píxeles de radio a más de 25 m (casi nada: lo diminuto son ojos y dedos de figuras cercanas). `pslReport()`.
  - El informe de rendimiento apunta `cambiosNuevos` (los tres informes, y si van apagados con `?nuevo=0`).
  - Sin pantalla, todo junto frente a `?nuevo=0`: Ágora 1.481k → 1.212k triángulos, Partenón 1.392k → 1.168k, Pireo 1.076k → 931k; llamadas 1.268 → 842, 526 → 605 y 409 → 412 (las llamadas varían mucho entre partidas sin pantalla). Falta la prueba en el mini-PC: enchufado y sin ahorro, sin parámetros y con `?nuevo=0`.
- (10/12) **Informe 14 del mini-PC: no es de v402.** Le faltan los campos que v398-v402 siempre escriben en «Ordenador» (`direccion`, `casasFundidas`, `referenciaCPU`, `bateria`, `ventana`, `cambiosNuevos`) y cuenta el terreno como antes de v402 (2 · 565k). Por sus cifras es una versión anterior a v396 (personas 1.050k triángulos en el Ágora; remar 456 llamadas y los destinos 750-1.085, como antes de arreglar la fuga): Ágora 6,5 fps, 902 llamadas, 2.293k triángulos. Navegador Edge 158 (el 13 era Edge 151). No se usa para comparar; hay que repetirlo con el Nóstos.html nuevo.
- v403 (10/12) **Informe 15 del mini-PC (v402, sin parámetros; enchufado, 67 %; referencia del ordenador 82 → 79 ms; ventana sin ocultar).** Primera prueba con los tres cambios. El ordenador iba más rápido que en el 13 (remar 15,2 → 25 fps; en el 11, 32,3), así que se compara con cuidado.
  - Ágora: 10,7 fps (13: 11,2; 11: 9,9); **gráfica 32 → 16,1 ms**, triángulos 1.304k → 992k, llamadas 779 → 755, dibujo 29,1 → 29,2 ms, fotograma del juego 53,5 → 56,2 ms. La gráfica ya no limita: limita el procesador (mandar dibujar ~29 ms, ~39 µs por llamada, y ~27 ms del resto del juego).
  - Gráfica más baja en casi todos los sitios (Partenón 22,4 → 21,4; Pireo 15,6 → 16,2; Pnyx 14,6 → 12,3; Hálade 44,5 → 15,3; Melítide 32 → 9,9). Desglose ya con el terreno real (Ágora 12 llamadas · 108k) y las piezas lejanas de verdad (Ágora 177 · 41k).
  - Puerta de la fase 1 en el Ágora: gráfica ≤ 25 ms cumplida; dibujo ≤ 20 ms y > 15 fps, no. Lo siguiente es bajar llamadas (~500 en el Ágora) y el tiempo del juego fuera del dibujo.
  - Memoria (montón de JS) 1.144 → 2.499 MB; sin pantalla no se reproduce (954 → 1.020 MB con los cambios). Arreglado de paso: 357 rehacía a veces la versión de ~885 triángulos y no liberaba la anterior (ahora `dispose`). Falta la prueba con `?nuevo=0` para separar los cambios del estado del ordenador.
- v404 (10/12) **Prueba más robusta y fusión lejana más rápida.**
  - El informe con `?nuevo=0` se quedó parado en la mecánica 18 de 111 (Llegada a Platea). Sin pantalla no se reproduce: Platea sola carga bien y encadenando 14 destinos las geometrías bajan (4.132 → 1.293), sin acumularse; `performance.memory` sin pantalla no se mueve (954 MB fijos), así que no sirve para ver la memoria. 348: cada mecánica tiene como mucho `RM.maxS` = 90 s (si no, «se atascó» y sigue; apunta `segundos`) y durante las mecánicas hay un botón «Terminar ya con lo medido» que da el informe con lo que haya.
  - 341/358: con cola, MG6 mira cada 0,2 s en vez de 0,7 (`MG6.tq`; con el radio de 520 m había ~200 casillas y la cola tardaba más de dos minutos). Ágora a los 30 s: 18 casillas (antes 7) y llamadas lejanas 556 → 210; a los 60-120 s, 95-115 frente a 110-184.
  - Medido para lo siguiente (llamadas): las ~345 llamadas instanciadas del Ágora son casi todas piezas distintas (336 geometrías, 89 materiales; 262 con < 100 triángulos por copia); la fusión por zonas (353, `?zf=1`) las baja a ~160 + ~44 mallas fundidas (Ágora −87 llamadas, Partenón −67) a cambio de ~+300k triángulos. Las figuras de piezas se funden de una en una por imagen (cada una > 3 ms): sin pantalla tardan minutos; en el mini-PC, a ~10 imágenes/s, bastante menos.
- v405 (10/12) **Informe 16 del mini-PC (v404, `?nuevo=0`; enchufado 100 %; referencia 72 → 69 ms, un ~12 % más rápido que en el 15).** Completo (Platea bien, 13 s por mecánica). Frente al 15 (los tres cambios encendidos):
  - Triángulos: Ágora 1.316k → 992k, Partenón 1.631k → 1.312k, Pireo 1.173k → 963k, Cinosarges 1.677k → 1.334k. Gráfica: Ágora 24,5 → 16,1 ms, Pireo 22,8 → 16,2.
  - Imágenes/s, con los cambios aun con el ordenador más lento: afueras mejor (Hálade 11,9 → 15,2; Melítide 11,6 → 16,1; Eria 15,7 → 18; Cinosarges 10,7 → 12,8; Diocares 10,8 → 12,9; Liceo 12 → 13,6); centro igual (Ágora 11 → 10,7; Partenón 10,8 → 9,5). En el Ágora mandar dibujar 25 → 29,2 ms y el fotograma 50,3 → 56,2: corregido por la referencia del ordenador (×82/72) queda casi igual. Se quedan los tres cambios.
  - Memoria 2.089 MB con `?nuevo=0` (2.499 con ellos): la mayor parte no es de estos cambios.
  - La comprobación de «menos de un píxel» de 358 se apaga (`PSL.px=0`, sin envoltorio de renderBufferDirect): en cada llamada costaba algo de procesador y solo se saltaba 1-2.
  - Sigue la puerta de la fase 1: gráfica ya bien; falta el procesador (mandar dibujar ~25-29 ms con ~750-800 llamadas en el Ágora).
- v406-v409 (8/12) **Informe 17 del mini-PC (`?zf=1`, misma versión que el 15; referencia 82 → 64 ms, el ordenador iba más rápido).** Frente al 15: Ágora 755 → 709 llamadas, 992k → 1.153k triángulos, 10,7 → 11,6 imágenes/s; Partenón 702 → 773 llamadas, 1.312k → 1.565k, 9,5 → 10,2; afueras peor (Hálade 15,2 → 11,6, Melítide 16,1 → 11,1, Cinosarges 12,8 → 11,4). **353 (`zf`) sigue apagado.**
  - Fotos del mini-PC en las mecánicas 4-5 (Pegaso, vuelta al Ágora): cuñas negras que convergen en un punto, una figura cercana hecha astillas y una mancha negra sobre la ciudad. Sin pantalla no se reproduce (terreno por niveles sin triángulos largos; pesos de huesos bien en todas las mallas con esqueleto; capturas de las 13 mecánicas con `?zf=1` limpias). Hipótesis: índices fuera de rango en una zona fundida de 353 (en Intel/D3D11 se dibujan como vértices en (0,0,0)). 353 ahora comprueba los índices al terminar una zona y no parchea si hay más copias que al fundir. Pendiente: saber si se ve también sin `?zf=1`.
  - Probado y quitado: piezas de hasta 1.000 vértices en 341 (sin cambio de llamadas); fundir las piezas marcadas `instNo` por 259 (mixto: Ágora −20, Partenón −35, Pireo +19).
  - Desglose de llamadas en el Ágora (sin pantalla): casas instanciadas ~300, personas ~275, piezas sueltas ~400 (de las sueltas en grupos fundibles, la mayoría son restos de 1-3 piezas por material y casilla: bajar el mínimo de 4 a 2 ahorraría ~30).
- v410 (8/12) **Fase 2, paso 1: en qué se va el fotograma (359_desglose_del_fotograma.js).** Mientras la prueba de rendimiento mide (rndMeasure llama a dsgStart/dsgStop), se cronometra con tiempo propio: cada función que llama el bucle (043) y gfTick (062), cada gancho de gfHook, y dentro del dibujo recolocar objetos (scene.updateMatrixWorld), huesos (Skeleton.update), mapa de sombras y el envío de cada llamada (renderBufferDirect); el resto de render es decidir qué se ve y ordenar. «Fuera del bucle» = tiempo entre imágenes fuera de frame() (navegador, espera a la gráfica, recolector, temporizadores; las tareas periódicas de 000 aparte). Sale en el informe como «En qué se va el fotograma» (14 partes por sitio) y en r.tiempos. Sin pantalla, en el Ágora: enviar llamadas, recolocar objetos y decidir qué se ve son lo mayor; luego seal2Tick, uxTick y los ganchos de 341. Las cuñas negras: no se habían visto antes de `?zf=1` (lo confirma quien prueba); 353 sigue apagado.
- (8/12) **Informe 18 (v410, sin parámetros; SIN ENCHUFAR, referencia 92 → 82 ms: más lento que el 17).** Ágora 8,8 imágenes/s, fotograma del juego 76,6 ms, dibujo 38,6. «En qué se va el fotograma» (Ágora / Partenón / Pireo, ms por imagen):
  - Entre imágenes 113 / 123 / 92; dentro del bucle 77 / 67 / 49; **fuera del bucle 36 / 56 / 44** (navegador, espera a la gráfica, recolector, temporizadores; tareas periódicas < 1 ms). En todos los sitios es ~30-57 ms: la mitad del tiempo, sin medir aún.
  - Dentro: enviar llamadas 19,8 / 16,6 / 11 (≈ 22 µs por llamada); **decidir qué se ve y ordenar 17,6 / 14,7 / 9,4**; **recolocar objetos (updateMatrixWorld) 9,3 / 8,9 / 5,8** (recorre TODA la escena, también lo oculto); uxTick 3-5 en todos los sitios; gfTick propio 2-5; npcStep 2,8 (Ágora); ganchos 231_graficos_4:134 1-4,5, 320_memoria:76 1-2,8, 341_arranque 1,9.
- v411 (8/12) **Fase 2, paso 2 (tras el informe 18).** Todo en bajo/medio, con interruptores:
  - **360_congelar_antes.js (`?fz=0`)**: la revisión de 279 (k11FreezeTick) avanza por tiempo (2,5 ms por imagen mientras hay mucho por congelar, 0,8 ms después) en vez de 350 grupos fijos, y congela a la 2.ª revisión igual (antes la 3.ª). Sin pantalla, a los 2 min 279 solo había congelado ~1.500 de ~13.000 grupos, así que el atajo de 319 (no recorrer lo congelado en updateMatrixWorld) casi no actuaba.
  - **360, parte 2 (`?fv=0`)**: al congelar un grupo se le calcula una esfera envolvente (null si lleva instancias, huesos, puntos, líneas o piezas con frustumCulled=false; los rótulos se cuentan por su escala). Al dibujar la escena con la cámara del juego y sin sombras, los grupos congelados cuya esfera cae fuera de la vista se ocultan solo durante ese dibujo: three.js no los recorre pieza a pieza. Captura con y sin: igual salvo la gente que se mueve.
  - **359**: mide también cada función de las cadenas uxTick/gfTick (uxTick costaba 3-5 ms sin saber de quién); «fuera del bucle» añade el retraso del navegador en llamar al bucle tras la señal de la pantalla y las tareas largas (>50 ms) que no son el bucle.
  - **219**: nueva prueba en «¿Qué ajuste ayuda más?»: «Sin la interfaz» (oculta todo menos el lienzo; rndHud) para saber cuánto cuesta pintar la interfaz.
- (8/12) **Informe 19 (v411, sin parámetros; sin enchufar, 76 %, referencia 84 → 63 ms).** Ágora 8,1 imágenes/s (fotograma del juego 87,4, dibujo 42,6, 766 llamadas), Partenón 8,4, Pireo 9,9, Liceo robles 13,5. Congelar antes: 1.123 grupos congelados de 8.154, todavía despacio.
  - «En qué se va el fotograma» (Ágora): 123 ms entre imágenes = bucle 87,5 + fuera 35,5 (el navegador tarda ~10 ms en llamar al bucle tras la señal de la pantalla). Dentro: enviar llamadas 22,5 (885), decidir qué se ve 18,1, updateMatrixWorld 9,8, gancho 341_arranque 4,4, npcStep 3,3 (30 veces), gancho 320_memoria 3,2, uxTick 3.
  - **«¿Qué ajuste ayuda más?»: sin la interfaz 6,9 → 9,9 imágenes/s** (el fotograma del juego apenas baja, 96,7 → 92,4: lo que se ahorra es del navegador al componer la interfaz sobre el lienzo). Sin sombras, sin efectos, ×0,75 y menos personas dieron 6,1-6,5 (ruido o calor; peor que la base).
  - Quien hizo la prueba no vio desaparecer la interfaz: rndHud ponía visibility:hidden en cada elemento, y lo que tenga visibility:visible propio dentro de un padre oculto se seguía viendo.
- v412 (8/12) **Interfaz ligera (361_interfaz_ligera.js, `?hl=0`).** En bajo/medio: clase `hlite` en body → sin backdrop-filter, box-shadow ni filter en svg/iconos/minimapa (el mensajero conserva un contorno amarillo simple, sin latido); brújula y minimapa a la mitad de ritmo (10 y 5 veces por segundo). Sin pantalla, en juego había ~20 svg con drop-shadow, el minimapa con drop-shadow (redibujado 10/s), el mensajero latiendo con 5 sombras y la brújula rehecha 20/s.
  - 219: rndHud oculta ahora con display:none!important a los hermanos del lienzo y de cada antepasado (se ve seguro). Nuevas filas: «Sin el minimapa», «Sin la brújula» (también sin dibujarlos: HL.noMini/noComp) e «Interfaz ligera quitada (como antes)» / «puesta». `cambiosNuevos` añade ilReport().
- v413 (9/12) **La escena por casillas (362_escena_por_casillas.js, `?ec=0`).** Medido sin pantalla en el Ágora: la escena tiene entre ~11.000 y ~27.700 hijos directos según el momento (en uno de ellos, ~9.700 mallas sueltas visibles de las que solo ~535 caían en el encuadre y ~9.500 estaban a más de 500 m). three.js los recorre todos en cada imagen al recolocar (updateMatrixWorld) y al decidir qué se ve. En bajo/medio y sin sombras, las mallas sueltas y los grupos quietos (sin huesos, instancias, puntos, líneas ni piezas con frustumCulled=false; no personas; esfera ≤ 40 m) se apuntan en casillas de 64 m (~1,2 ms por imagen como mucho); al dibujar, renderer.render recibe la escena sin las casillas fuera del encuadre o más allá del plano lejano (cambia scene.children por una lista corta y la devuelve; si algo se añade o quita mientras dibuja, se pasa a la lista de verdad). Lo que se mueve o sale de la escena se quita de su casilla (400 revisadas por imagen). Fotos con y sin: iguales salvo humo, partículas y personas. `ecReport()` en `cambiosNuevos`. Sin pantalla el tiempo no se puede comparar (SwiftShader); se mide en la prueba final.
- (9/12) **Resumen de las 19 pruebas y predicción (pedido: no más pruebas hasta acabar los cambios).** Lo aprendido: (1) el mini-PC está limitado por el procesador, no por la gráfica (16-25 ms); resolución, sombras, efectos y menos personas detalladas nunca ayudaron. (2) Las grandes subidas vinieron de arreglar fallos (A* en cada imagen, sellado sin fin, fuga de instancias, texturas de huesos): Dípilon 0,9 → 18. (3) El estado del ordenador (batería, ahorro, calor) cambia los resultados hasta ×2: solo valen las comparaciones dentro del mismo informe. (4) En el Ágora: ~123 ms entre imágenes = ~50 de dibujo en el procesador (mandar ~885 llamadas 22, decidir qué se ve 18, recolocar 10), ~37 del resto del juego y ~35 fuera del bucle; la interfaz encima del lienzo costaba ~40 % (6,9 → 9,9). Predicción con 361+362: Ágora de ~8 a ~11-15 imágenes/s; sitios tranquilos (Liceo, Academia, puertas) de ~10-14 a ~18-28. 30 en el Ágora no llega con ajustes: haría falta «hornear» la ciudad (fundir lo quieto por casillas y material al cargar, ~885 → ~250 llamadas) y bajar el resto del juego.
- v414 (9/12) **La ciudad horneada (363_ciudad_horneada.js).** Medido sin pantalla en el Ágora antes de hacerlo: de ~300-350 llamadas instanciadas, ~150 son de 005 (CHUNKS) y fundibles (~30 materiales, ~90-115 pares casilla 420 m × material); el resto son casas detalladas de 264 (~70, cambian al acercarte), vegetación, transparentes, piezas pesadas de 311 e instancias de otros módulos. Por eso el horneado da menos de lo previsto en el resumen (885 → 250 no es posible: personas ~175 y rótulos no se funden). Cambios en bajo/medio: 353 encendido por defecto con zonas de 420 m (las mismas casillas de 005: mismo descarte por la vista y mismos triángulos; antes 1.260 m) hasta 650 m (deshace a 900), tope 2,5 M vértices fundidos (`HC.vmax`), y 358 salta lo que mide menos de 2 píxeles de radio a más de 25 m (`PSL.px=2`). Sin pantalla a los 100 s: 11 casillas, 182 mallas → 107, ~600k vértices, 2-5 ms por imagen mientras construye; fotos con y sin, iguales. `?zf=0`, `?ps=0` o `?nuevo=0` lo apagan; `HC.off=1` en marcha. `hcReport()` en `cambiosNuevos`. Previsión revisada para la prueba final (361+362+363): Ágora ~8 → ~11-15; sitios tranquilos ~18-28.
- v415 (9/12) **Niebla ajustable (364_niebla_ajustable.js).** Menú › Accesibilidad › «Distancia de la niebla»: normal, 1.500, 1.000, 700, 450, 300 o 200 m (`ACC.fogD`, se guarda). Solo al dibujar con la cámara principal: la niebla acaba en fogD (empieza al 40 %) y lo que queda más allá no se manda a dibujar: casillas de 362 (`ECZ.farD`), casas instanciadas de CHUNKS y zonas fundidas de 353. El plano lejano de la cámara no se toca (cielo y estrellas a 3.200-3.500 m). Todo se devuelve tras dibujar (089, la caverna, 274 y 331 siguen igual). Sin pantalla en el Ágora: 603 → 449 → 427 llamadas (normal / 450 / 200 m); los montes lejanos quedan como siluetas del color de la niebla. La prueba de rendimiento añade «Niebla cerca (450 m)» y «Niebla muy cerca (300 m)» a «¿Qué ajuste ayuda más?»; `nbReport()` en `cambiosNuevos`.
- v416 (9/12) **Plan de 20 fps: menos trabajo en lo lejano (365_menos_trabajo_lejano.js).** Tres cambios para el nivel bajo, sin pruebas intermedias (la próxima prueba de rendimiento es la final). (1) Menú › Accesibilidad › «Personas a la vista» (`ACC.peopleD`: automático = 70 m en el nivel bajo y sin límite en los demás; todas = -1; 150/110/80/60/40 m): más allá, ni transeúntes enteros ni figuras planas (`IMP.D`/`IMP.F` se recortan cada imagen, guardando lo que pongan 269/321), ni figuras quietas y estatuas de 340 (`flDist`); los paseantes de fuera se mueven cada 12 imágenes (043, `WLOD.far`/`WLOD.nf`). (2) `op6Start` (341) a los 0,4 s de jugar en vez de a los 4 s; la fusión de destinos lejanos de 320 (`memMerge`, ~3 ms cada uno) va seguida, uno cada dos imágenes, en los primeros 40 s o mientras hay un menú abierto, en vez de uno cada 2 s durante minutos. (3) Nivel bajo: palomas y humo de 231 en imágenes alternas (con el tiempo acumulado) y charcos cada segundo. `?pz=0` o `?nuevo=0` lo apagan. La prueba añade «Personas a la vista: todas (sin límite)»; `pczReport()` en `cambiosNuevos`. Previsión: Ágora/Partenón 17-24 fps (más cerca de 24 con niebla a 450 m), sitios tranquilos 25-30+.
- (9/12) **Informe 20 (prueba final tras 361-365).** Frente al 19 (mismo equipo, también sin enchufar): Ágora 8,1 → 11,2 imágenes/s; Partenón 8,4 → 14,2; Pireo 9,9 → 18,6; Dípilon 11,6 → 17,8; robles del Liceo 13,5 → 21,7; Academia 13 → 17,5; camino de Tebas 10,8 → 16,6; Liceo 9,1 → 15,7. Peor en Pnyx, Diocares, Cinosarges y Hálade (7-9,5): allí la gráfica pasó de 10-23 a 26-44 ms con las mismas llamadas; sin causa clara (puede ser la batería al 50 % o las zonas horneadas enteras). Menos de lo previsto (17-24 en el Ágora). Hornear la ciudad casi no bajó llamadas (las casas instanciadas bajan, suben las zonas fundidas). La tabla de ajustes salió muy ruidosa (6,2-9,6 sin orden). Lo nuevo encontrado: a three.js se le seguían pasando ~8.800 hijos en cada imagen; sin pantalla, ~7.900 eran trozos de vegetación instanciados y ocultos.
- v417 (9/12) **362 tampoco pasa lo oculto.** Al dibujar, los hijos directos ocultos (y los de las casillas) no se pasan a three.js: sin pantalla en el Ágora, 9.396 → 1.096 hijos por imagen, mismas llamadas y fotos iguales. Lo que vuelve a verse entra en la lista en esa misma imagen. `ECZ.hid=0` lo apaga; la prueba añade la fila «Lo oculto, otra vez en la escena (como antes)».
- v418 (9/12) **Menos llamadas y gente más barata (366–370).** 366 `GMB`: «Gente en las calles» (mucha/poca; en bajo 0,75 de la actividad), `npcStep` sin comprobar muros a más de 25 m en bajo, repaso de figuras 15 por imagen (`FF.per`). 367 `RUH`: los rótulos (sprites) que comparten textura se dibujan en una sola malla instanciada (37 rótulos → 3 llamadas). 368 `mtuPlain/mtuMat`: en 341 los materiales Lambert lisos van todos a un único material con color por vértice; en bajo `MG6.minP=2`, `maxV=1200` y casillas con grupos extra (`+1..3`). 369 `CPT`: las listas de casas iguales de varias zonas se juntan en una (poco efecto: casi cada pieza es única, 18 listas → 12). 370 `GPU` (WebGL2): la gente entre 10–14 m e `IMP.D` se dibuja con la animación horneada en una textura (24 pasos de andar + 12 de reposo) y una malla instanciada por tipo; los huesos sólo cerca. Sin pantalla: 429 → 420 llamadas en el Ágora, fotos iguales salvo la pose, sin errores. Se apagan con `?rh=0`, `?mu=0`, `?ct=0`, `GPU.off`; la prueba tiene filas A/B para cada uno.
- Informe 21 (10/12, mini-PC Intel N, sin enchufar al 100 %): fuera de Atenas algo mejor (media de destinos 14,5 → 15,6 imágenes/s; fotograma del juego 49 → 45 ms); en Atenas menos llamadas (Ágora 733 → 608, Robles 119 → 59) y menos código propio (Ágora 77,6 → 63,8 ms; npcStep 4,67 → 0,59 ms; el gancho de 341 desaparece de la lista), pero la gráfica marca 40–45 ms en la ciudad y manda: 6–7 imágenes/s. La resolución ×0,75 no cambia la gráfica: pesan los triángulos (~1 millón en el Ágora; gente 237 mil). Lo único que se repite en los informes 20 y 21 en la tabla A/B: sin la brújula +1,5 imágenes/s; las filas nuevas (casas por tipo, gente en la gráfica, mucha gente) quedan dentro del ruido.
- v419 (10/12) **371 brújula quieta.** La brújula sólo se rehace si cambia lo que enseña (rumbo al grado, objetivo, distancia escrita, faro, tema); andando recto o parado no toca la página. En nivel bajo la gente pasa a la versión ligera desde 20 m (antes 30). `?bq=0` lo apaga; `bqReport` en «cambiosNuevos».
- v420 (10/12) **372 piezas diminutas y casas detalladas solo en el encuadre.** Al dibujar con la cámara principal (bajo y medio): (1) las copias de las listas de casas (CHUNKS, sin vegetación ni las partidas de 311) que medirían menos de 2 píxeles (1,5 en medio) no se dibujan; (2) las de piezas de 120 triángulos o más a más de 100 m (140 en medio) van con la versión sencilla de 354 (`hlDec`); (3) lo que más pesaba de verdad: las casas detalladas e intermedias de 264 (`EDD.meshes`, frustumCulled=false) se dibujaban todas, también a la espalda; ahora solo las del encuadre (con sombras, también las de menos de 40 m). Sin pantalla, en el Ágora: 1.026k → 822k, 1.012k → 853k y 956k → 734k triángulos por imagen; casas instanciadas ~275k → ~105k; (1) y (2) solos apenas 2–19k (el censo previo contaba listas que la ciudad horneada ya aparta). `?pd=0` o `PDZ.off` lo apaga; fila A/B «Piezas diminutas como antes». Ojo: el nombre `PD` ya existe (162, 293). Pendiente visto al medir: las aves de Blender cuestan 63k triángulos (1.804 por ave) y la categoría «personas» da saltos grandes de un fotograma a otro (hasta 1,8 millones).
- v421 (11/12) **Gente completa solo de cerca (373), aves recortadas (351) y prueba doble (219).** (1) Los saltos de triángulos de la gente (≈300k → 600–740k varias imágenes) eran figuras de una malla con la geometría completa (14–16k) a 16–40 m y hasta a 636 m: 269 (`bp1Lod`) solo mira BP.list y BPF.list cada 0,35 s de juego. 373 (`GCC`), justo antes de dibujar, pasa a la aligerada toda figura con `userData.bp1` y la completa a más de la distancia de 269 + 2 m (busca las figuras en la escena cada 1,5 s; en la prueba sin pantalla llegó a corregir 164 en una imagen). (2) 351: las aves (1.804 triángulos cada una, frustumCulled=false, todas a menos de 400 m) ahora solo las del encuadre, ninguna de menos de 1,5 píxeles y una versión de 66 triángulos (`aviDec`) a más de 12 m: aves ~76k → ≤5k triángulos. `AVI.allLod=1` lo apaga. (3) La prueba de rendimiento mide en cada sitio «todo puesto», «sin lo de hoy» (GCC.off, AVI.allLod) y «sin lo de hoy ni lo de ayer» (más PDZ.off), 6 s cada una con el orden rotado; tabla «Prueba doble» tras «Por sitios» (`rndDbl`, `rndDblTable`). Sin pantalla en el Ágora: 1.025k / 1.078k / 1.250k triángulos. Alarga la prueba unos 7 minutos.
- Informe 22 (11/12, mini-PC, sin enchufar al 79 %; la referencia de CPU pasó de 59 a 90 ms durante la prueba): media por sitios 13,3 → 21 imágenes/s (Ágora 7,3 → 17,3; triángulos 964k → 543k). La prueba doble no separa bien lo de ayer y lo de hoy en FPS (ruido); lo de ayer quita ~170k triángulos de media, lo de hoy ~18k. En el Ágora manda el procesador (bucle 51 ms: 14 enviando ~600 llamadas, 12,5 decidiendo qué se ve, 4,2 recolocando); en Diocares, Cinosarges, Liceo y Hálade la gráfica (32–37 ms), sobre todo por la vegetación (~500k en Cinosarges).
- v422 (11/12) **Escena quieta (374) y vegetación lejana sencilla (368_vegetacion_lejana).** (1) `THREE.Object3D.prototype.updateMatrixWorld` reemplazado: cada objeto guarda posición/giro/escala (`__mc`) y sólo rehace su matriz si cambian o si `matrixWorldNeedsUpdate`; la del mundo, si cambió la propia, la del padre (contador `__wv`/`__pv`) o el padre (`__pp`). La escena se queda con `matrixAutoUpdate=false` mientras está puesto (si no, arrastraba a todos los hijos). Sin pantalla: ~86 % de los objetos quietos. Todos los niveles; `?mw=0` / `ESQ.off`. (2) 341 por casillas acepta piezas de varios materiales (cada cara a su cubo; sus cubos se hacen aunque sean pequeños) y las `instNo`: `mg6Ok`, `mg6Top`, `mg6Build` reemplazados en 374. Sin pantalla, llamadas de piezas en 520 m: 737 → 693 (las sueltas 615 → 349, pero las fundidas 121 → 344: los cubos por material de cada casilla de 64 m son muchos). `?mm=0`. (3) 368_vegetacion_lejana `VGL` (va antes que 369 al dibujar, ve sus listas juntadas): cada lista de vegetación repetida (40–1.500 triángulos) se parte en cercanos (modelo completo) y lejanos (> 60 m bajo, 90 medio) con una versión sencilla (cubitos crecientes hasta ~1/3 de los triángulos); fuera del encuadre o de menos de un píxel, fuera. OJO: la esfera de la geometría de esas listas es la de toda la zona (radio ~110 m): se usa la de la caja de posiciones (`vglSph`). Con sombras, las que dan sombra no se tocan. Cinosarges sin pantalla: vegetación 520k → 180k, diferencia de imagen igual que el ruido. `?vl=0` / `VGL.off`. 219: prueba doble = todo / sin lo de hoy (ESQ.off, VGL.off) / sin nada (además GCC.off, AVI.allLod); filas A/B nuevas; esqReport y vglReport en cambiosNuevos. Los triángulos negros enormes de las capturas sin pantalla del Ágora ya salían antes (no son de esto).
- v423 (12/12) **Citas líricas en los banquetes (375).** `lirSong(ro,fin)`: en Atenas, la rama de mirto (escolio); en Roma, versos en la cena. 4 opciones por día de `LIR` (2 que encajan, 1 regular, 1 mala) con la cita y su fuente: escolio de la salud (Platón, Gorgias 451e), Alceo fr. 366/333, Safo fr. 16 (Solón y su sobrino, Eliano), Jenófanes B1, Píndaro Ol. I, Arquíloco fr. 5, Eurípides en Las nubes, Temístocles y la lira (Tusculanas I 4); Horacio Odas I 11, I 37, II 14, IV 2, Catulo 85, copas de Boscoreale y Trimalción, Marcial III 50 (dicho como «unos años después»), Cicerón en Séneca Ep. 49. En 216 va antes del kótabos (envoltura de `lKottabos`); en 332 J4 es la tercera pregunta (umbrales 3→5 y 2→3 sobre 6).
- v424 (12/12) **Jenófanes en el diálogo de Antístenes (010).** Tema nuevo «¿Cómo son los dioses?»: muchos dioses por costumbre, uno por naturaleza, que no se parece a nada (Cicerón, ND I 32; Clemente, Strom. V 108), y Jenófanes B15 (bueyes y caballos), B16 (etíopes y tracios: su madre era tracia) y B11 (Homero y Hesíodo). Fuentes añadidas a `SRC.antistenes`.
- v425 (12/12) **Informe 23.** (1) Fallo grave: 6.116 errores «reading 'pts'» en el bucle desde la fila «Personas a la vista: todas»; desde ahí ninguna imagen se dibujaba (Dibujo 0 ms, ~50 FPS falsos) y las filas A/B de después no valen. Causa: los paseantes quietos (`mode:'idle'`, sin `userData.road`) que se sientan o siguen a alguien (137, 346) reciben `wait=0` y al llegar caían en la rama de caminos de 043. Ahora vuelven a su sitio y se quedan quietos. (2) La prueba doble daba «Todo» 17,1 FPS frente a 19,8 «Sin lo de hoy» pese a 155k triángulos menos: 368 repartía de nuevo todas las listas de vegetación en cada giro de cámara (la prueba gira siempre). Ahora el encuadre se toma 15° más ancho por lado y solo se rehace al andar 3 m o girar más de 10° (informe: «rehecho N veces»). 374 (escena quieta) no cambió «recolocar» (4,18 ms): se deja, a vigilar en el informe 24.
- v426 (12/12) **Diez optimizaciones y prueba alterna.** (1) 369: copias de casas fuera del encuadre (12° más ancho) o de menos de un píxel no se dibujan; piezas de muchos vértices tienen versión sencilla a más de 90/130 m (?cl=0). (2) 376 mide cada envoltura del dibujo por separado (registro RLT en 003, el build antepone `__MOD`); 368/360/373 ya no recorren toda la escena en cada imagen. (3) 362: casillas enteras dentro del encuadre no se comprueban pieza a pieza (?ef=0). (4) 377 comparte materiales iguales (clave con sufijo de instanceColor: r128 falla si se comparte entre InstancedMesh con y sin color) (?mc=0). (5) Material único también para piezas con textura (incluye CanvasTexture; no las de onBeforeCompile) (?mx=0). (6) 378: ganchos seguros del bucle por turnos cada 2-3 imágenes (?gt=0). (7) 356: paso 20 para el terreno lejano y distancias ×1,8 (500k→98k triángulos) (?tg=0). (8) 379 prepara sombreadores antes de que entren en pantalla (?pc=0). (9) 380: solo las N luces de punto más cercanas (3/4/6) dan luz, con rellenos para no recompilar (?lm=0). (10) Menos basura por imagen (listas reutilizadas, claves numéricas). Prueba: nuevo método alterno (219 `rndAltRun`): sin/con 3 veces intercalado en el Ágora y la Puerta Hálade al principio, y lámparas de noche; la prueba doble se quitó. 5 y 8 no se pueden alternar en vivo (se ven en recuentos y llegadas).
- v427 (13/12) **Material propio de las copias y geometrías compartidas.** (1) Perfil sin pantalla de la v426: ~2,3 ms por imagen en `getProgramCacheKey` (más getParameters). ~20 materiales (sobre todo piedra triplanar de 036) los usaban piezas sueltas y copias (InstancedMesh); r128 recuerda un solo sombreador por material y cambiaba dos veces por imagen. 381 envuelve `renderBufferDirect`: si un material ya se dibujó en una pieza suelta, las copias usan un gemelo (con/sin color por copia) que comparte userData, uniforms, onBeforeCompile y clave; se sincroniza en cada imagen y se copia entero si cambia la versión. Medido: de ~30 cambios de sombreador por imagen a 0. ?mi=0 / `MDC.off`; fila 11 en la prueba alterna. (2) Fallo: triángulos negros enormes cruzando la pantalla a ratos (solo con 369 «casas por tipo»). Causa: geometrías hechas con los atributos de otra (354, 368, 369, 372); al liberar una, r128 borra los datos de la gráfica y la otra conserva el VAO apuntando a lo borrado. `geoShare(src)` en 003 las ata: liberar una avisa a la otra (`GSH.n`). Un parche general en BufferGeometry.prototype retenía geometrías que se crean en cada imagen (+90 MB/s): descartado. Las rocas negras de la colina del Areópago en las fotos sin pantalla ya salían en la v425 (no es de esto).
- v428 (13/12) **Informe 24 y prueba alterna más fiable.** Todos los sitios salieron ~2× más lentos que en el informe 23 (Ágora 17 → 9,4 FPS; Gráfica 14 → 33 ms), pero funciones que no se han tocado también iban un 40-50 % más lentas (findFocus 0,57 → 0,82 ms, cullTick 0,33 → 0,49, objTick 0,08 → 0,12): el equipo rendía menos en esa prueba; las filas por sitio no se comparan con la 23. En la tabla alterna, en el Ágora casi todo «empeoraba» (también cambios sin relación) y en la Hálade ayudaban la vegetación lejana, 11 (copias), la escena quieta y las lámparas de noche. El método tenía un sesgo: 3 parejas (2 en un orden, 1 en el otro) con la mediana cargan una tendencia hacia un lado. Ahora 4 parejas alternas y la media (anula una tendencia lineal), asentado 1,5 s, fila 0 de control (no cambia nada) y una fila con todo lo de v426-v427 apagado a la vez. La comparación tarda ~11 min en vez de ~6.
- v429 (13/12) **Plan «como Skyrim», fases 0 y 2 (la 1 aplazada).** Fase 0: tabla «Metas del nivel» en el informe (219 `RND_META`: bajo 250 llamadas / 350k triángulos / 8 ms de capas propias / 25 FPS; medio 400/600k/6/30; alto 700/1200k/5/45), con ✓/✗ por sitio; «capas propias» = envolturas del dibujo + ganchos del desglose. Fase 2: medido sin pantalla en el Ágora, de 419 llamadas de piezas sueltas 335 eran piezas aptas para MG6 que nunca se procesaban (399 grupos a más de 520 m, MG6.R); casillas de 64/128/256 m daban 244/216/195 llamadas: manda el radio, no el tamaño. 382 sustituye mg6Tick: franja lejana 520–1.600 m en casillas de 128 m (clave «L…»), hechas si el centro está a > R−40 y deshechas a < R−100 o > 1.750 m; misma validación. ?fl=0 / `MGL.off` (esconde al instante sin deshacer); fila 12 en la prueba alterna. Sin pantalla: 782 → 691–737 llamadas con solo 9 casillas lejanas (la cola va lenta sin pantalla), 2–3 ms por casilla. Fase 1 (hornear el mundo) aplazada con permiso de la persona: el cálculo de la fusión no es el cuello de botella; revisar si el tiempo de carga (59 s) lo justifica. Además: `geoShare` (003) ahora solo en un sentido (liberar la copia no borra nada; liberar la original rehace las copias); en los dos sentidos hubo 3 millones de avisos al aplicarlo a `chunked()` (005), que ya lo usa. Las originales las liberan sobre todo frRelease (292) y memMerge (320).
- v430 (13/12) **Plan «como Skyrim», fases 3 a 7 (sin mundo horneado: todo se calcula mientras se juega).** (3) 383 `mgvBuild`: las casillas lejanas de 382 se funden en UNA malla por cara (por delante / dos caras) de color por vértice (color de la pieza × color del material × color medio de su imagen, `mgvAvg`, pasado a lineal si la imagen es sRGB) con `MeshLambertMaterial({vertexColors})`, sin sombra; fuera las piezas de < 0,6 px a la distancia mínima de la casilla y las que 291 ya aparta por distancia (dcLim × DC.k). Lo transparente, recortado, brillante o de otro tipo de material sigue como en 374. Sin pantalla en el Ágora: casillas lejanas 799 piezas en 128 mallas (v429) → 542 piezas en 17 mallas, 292 sin dibujar, 12k triángulos. `?vl=0`. (4) 384 `VRC`: memoria por «sitio de vista» (casilla de 16 m × 8 rumbos) de las celdas de 293 que quedaron tapadas; al volver se preguntan en la primera imagen y basta una respuesta negativa (nunca se oculta sin respuesta de la gráfica). Con la cámara quieta (`camQuieta()`), 293 trabaja 1 de cada 3 imágenes. `?vr=0`, fila 13. (5) 385 `CPT2`: con la cámara quieta, `dcPre` (291) 1 de cada 4 imágenes; en el nivel bajo, `piesTick` (228) 1 de cada 2 con el tiempo sumado. `?ct=0`, fila 14. Sin pantalla, con la cámara quieta se saltó ~45-60 % de las pasadas. (6) 386 Menú › Accesibilidad › «Modo» (`ACC.modo`): rendimiento = un nivel menos que el medido, niebla 1.000 m (700 en bajo), personas a la vista 50 m y gente «poca» (`ACC.crowdModo` marca que la puso el modo); calidad = un nivel más. Si el nivel se eligió a mano, no lo cambia. (7) 382 `mg6Zona()`: la fusión (y la lejana) funciona también en los destinos (antes solo a < 6 km del centro); no en interiores (Y 2.400), Hades, leyendas ni con la cámara por encima de 1.000 m. Esparta: 37 casillas, 509 piezas en 199 mallas; Corinto 43 / 445 / 183. `?dz=0` vuelve a la regla de 6 km. Roma ya estaba dentro de los 6 km. Informe: `mgvReport`, `visReport`, `cpt2Report`, `mrcReport` en «cambiosNuevos». Ojo: el nombre `VIS` ya existía en otro módulo (el juego no arrancaba); ahora `VRC`.
- v431 (13/12) **Informe 25 (v430, sin parámetros; sin enchufar, 100 %; referencia 78 → 89 ms).** Media de los 14 sitios: 20,5 FPS (informe 24: ~13; informe 23: 18,1). Mucho mejor en las afueras (Diocares 10 → 21,2 frente al 23; Cinosarges 11,5 → 21,8; Hálade 9,3 → 15,7; Liceo 9,8 → 14,2); peor en el Ágora (23: 17 → 12,3; dibujo 26 → 40 ms, gráfica 14 → 31, recolocar objetos 4,2 → 9,2, enviar llamadas 13,6 → 19,8 con 544 → 646 llamadas). Capas propias en el Ágora: 293 4,6 → 1,5 ms (fase 4) y 291 2,9 → fuera de la lista (fase 5). Prueba alterna: la fila de control varía −7 a +10 ms, así que casi todo sale «no se nota»; fila 13 (fase 4) «ayuda» en la Puerta Hálade (+11 ms) y +29,5 de media en el Ágora. Al acabar la prueba solo había 20 casillas de 64 m y 3 lejanas en el Ágora. (1) Por qué: el gancho de 341 va por turnos (378: 1 de cada 3 imágenes en el bajo) con 5 ms. 382 `gfHook('382_prisa')`: mientras la cola tenga más de 10 grupos o durante 15 s tras un salto de más de 200 m, además se trabaja 4 ms en CADA imagen (`mglWork`). Sin pantalla: la cola se vacía en < 10 s (antes, minutos). `?cp=0`. (2) Probado y quitado: que un grupo sacado por CULL (113) no deshiciera su casilla (117 casillas se deshacían «fuera» en el Ágora): se quedaban 123 casillas en vez de 33, pero con las mismas llamadas (~1.000 frente a ~900) y más triángulos: lo suelto que queda ya lo aparta 291 por distancia. (3) 387 `QSB`: recolocar objetos. De 13.552 hijos de la escena se recorren ~1.050 (14.600 objetos dentro); los que llevan 90 imágenes sin que nada de dentro cambie (374 cuenta `ESQ.n1`/`ESQ.nw`) se revisan 1 de cada 4, por turnos. Sin pantalla: 2,7–5,4 → 1,0–1,8 ms; se salta ~35 %. Lo que cambia dentro de esos grupos: palomas (avn), piezas de personas. `?qs=0`, fila 15. Ojo: construir.py no avisa de un error de sintaxis (el juego.js sale sin minificar, 9 MB): comprobar con `node --check` los módulos nuevos.

## v432 (13/12) · informe 27
- Informe 27 (v431, sin cable, 84 %; el equipo se fue frenando: CPU de referencia 52 → 90 ms): media ~17 FPS, Ágora 10,6. En el Ágora, recolocar objetos (updateMatrixWorld) 11,8 ms: 387 no servía porque casi ningún grupo pasaba 90 imágenes quieto.
- Medido sin pantalla: el 70 % de lo que se repasa son piezas de personas (8.743 de 12.248 nodos; 4.062 de gente a más de 60 m), mezcladas con edificios en grupos grandes.
- 374: la parte «matriz propia» sale a `esqSelf(o,t)` (el prototipo la llama y luego recorre los hijos).
- 387: (a) por niveles: si un grupo cambia, se baja a sus hijos y cada uno lleva su cuenta de quieto (`?qh=0` lo quita); (b) gente lejana en bajo/medio: a >40 m se recoloca 1 de cada 2 imágenes, >80 m 1 de 3, detrás de la cámara 1 de 4 (`?qp=0`; QSB.pp). Mismo fotograma: 8.400 → ~3.000 objetos por llamada.
- 362: «casillas enteras sin comprobar pieza a pieza» salió peor en las 4 parejas de los dos sitios (−10/−13 ms): apagado por defecto (`?ef=1` lo enciende; ECZ.inF0). Fila 3 invertida («con» = encendido) y las filas admiten un 4.º elemento que se llama al acabar.
- 219: fila 16 (QSB.pp).

## v433 (13/12) · ideas de juegos populares (J1-J10)
- 388 (J1): orden de lo opaco por grupo, renderOrder, programa de sombreador, material y distancia (`renderer.setOpaqueSort`); cambios de programa en el Ágora 134 → 46. `?so=0`; PSO.off en marcha.
- 389 (J2): figuras de piezas andando = una malla con atributo `aLeg` y el paso calculado en el sombreador a partir de la posición (misma fórmula que personWalk, error 0,000 m). Copias de 341 sin piezas sueltas; 387 solo recoloca la raíz lejos (`pwPersonUpd`). Solo bajo/medio; `?pw=0`.
- 382 (J3): hasta 8 casillas de más por sitio para objetos `mg6Top`; `k11t` en MEM_UD; extras también en las casillas lejanas. `?ex=0`.
- 390 (J4): descarte de grupos quietos en una lista plana de esferas (incluye InstancedMesh por instancia); se esconden solo durante el render. Sin sombras. `?lp=0`.
- 391/391b (J5): visibilidad del 293/384 guardada en localStorage y una semilla precalculada (`herramientas/pruebas/visibilidad_semilla.js` + `.py`; 41 vistas en Atenas, 42 en Roma). Si falta la casilla exacta, sirve la más cercana hasta ±2 casillas con el mismo rumbo (`vsvFind`). `?vg=0`.
- 392 (J6): ganchos aplazables con presupuesto por imagen (bajo 3 ms, medio 4, alto 6), prioridad por espera, forzados a 2K imágenes. `?pb=0`.
- 043 (J7-J8): paseantes a media distancia (30 m bajo, 45 medio) cada 2 imágenes; cercanos a paso fijo de 20 Hz con posición y paso estimados entre pasos. `?wl=0`, `?wf=0`. Arreglado `w.lodA=0` que estaba dentro de un comentario.
- 393 (J9): k11Dedupe/k11Tiny por trozos de 1,5 ms; casillas de fusión partidas (`+s`) si saldrían de más de 12 ms. `?tt=0`.
- 394 (J10): en menús/diálogos o 12 s tras un salto de >200 m, más tiempo para fusión y figuras; al vaciarse la cola, `renderer.compile` una vez. `?pc=0`. (J10 ya era un nombre de 332: aquí PCL.)
- 219: filas J (todo a la vez), J1, J4, J6, J7-J8; informes nuevos en cambiosNuevos.

## v434 (14/12) · más ideas de juegos populares (K1-K10)
- 401 (K1): grupos de gente escondidos a más de PCZ.D+90 m pasan a un Group fuera de la escena (`GLF.box`, siguen teniendo padre para 116/198); vuelven a <D+60 m o al hacerse visibles. Sin pantalla: 130-230 grupos fuera. `?ga=0`.
- 399 (K2): la lista de dibujo se reutiliza en bajo/medio sin sombras si la cámara no se movió (>0,25 m o >1° la rehace) y como mucho 1 de cada 2 imágenes; en esas imágenes `scene.children` se cambia por las luces activas y `finish` limpia lo invisible/sin padre. 42 % de imágenes sin recorrer la escena. `?lr=0`.
- 402 (K3+K4): fotos (impostores) de 8 vistas en un atlas de 2048 para piezas sueltas lejanas (K4 monumentos ≥2.500 triángulos a >300 m, K3 cualquiera a >520 m); se rehacen si el sol gira >10°. Ganancia pequeña: ~11 piezas, ~23 mil triángulos, porque casi todo lo lejano ya está fundido en casillas gigantes o en copias. `?im=0`, `?fo=0`.
- 398 (K5): calima en bajo solo cuando el equipo va justo (AQ.lvl<2, AQ.pr<0,9 o tope K8): niebla hasta 1.150 m y cámara hasta 1.190 m (cielo escalado). `?ca=0`; CAL.force para la fila 219.
- 400 (K6): si la resolución baja de 0,95, se dibuja en un objetivo pequeño y se escala con bilineal + RCAS (nitidez de FSR 1); permite bajar a 0,5. No con GFX/DOF. `?en=0`.
- 397 (K7): orden de lo opaco de cerca a lejos (por franjas) cuando manda la gráfica; por sombreador cuando manda el procesador (3 votos seguidos). `?qf=0`.
- 396 (K8): tope de 30 imágenes estables si la media pasa de 21 ms y >30 % pasan de 22 ms; se quita con medida de gráfica o probando 3 s cada 30 s. Pasa a AQ los FPS reales con tope. `?rc=0`.
- K9: 360 y 259 sin desestructurar Map por imagen (forEach); dzUnderRoof (151) guardado mientras el jugador se mueve <0,4 m y <300 ms.
- 403 (K10): tiempo real de la gráfica con EXT_disjoint_timer_query_webgl2 (media por sitio); lo usan K7 y K8. Sin pantalla no existe. `?gq=0`.
- 219: filas K (todo), K2, K3-K4, K1, K6 (si está activo), K5 (invertida), K7; informes nuevos en cambiosNuevos.
- Las manchas negras dentadas en la colina de la Acrópolis en capturas sin pantalla ya salían con todo K apagado: no es de v434.

## v435 (15/12) · tercera tanda de ideas de juegos populares (L1-L10)
- 370 (L1): la gente en la gráfica (VAT) también para figuras dentro de grupos (BP anidadas, posición por matrixWorld) y para las figuras de Blender sueltas (BPF, 268) a más de 40 m, quietas. `?g1=0`. Ganancia pequeña: casi todas las figuras lejanas ya eran de 370.
- 405 (L2): presupuesto de animación (como el Animation Budget Allocator): cada figura cada 1/2/3/4 imágenes según 12/30/60 m, 6 si no se ve, con el tiempo acumulado; tope 18 (bajo) / 30 (medio) por imagen; no toca las de 370. Sin pantalla ~1,3 de 10 figuras al día por imagen. `?ab=0`.
- 404 (L3): fondo lejano a menos ritmo: lo opaco y fijo a más de 280 m (bajo) / 350 m (medio) sale del dibujo normal y se dibuja por trozos (5/4) en una imagen doble que se reproyecta (rotación + profundidad). Sin pantalla: ~730 piezas fuera, 141 llamadas y ~23 ms por trozo (repartido). Solo WebGL2, sin sombras, no en alto. `?fj=0`.
- 409 (L4): texturas comprimidas DXT1 al vuelo en un trabajador (con todos los niveles), solo «map» opaco de materiales opacos, lados potencia de 2 y ≥256×256 en total, 15 s sin cambiar; si la original cambia se deshace. Necesita WEBGL_compressed_texture_s3tc: el navegador sin pantalla de las pruebas no lo tiene, así que solo se probó el compresor aparte (decodificado: 34 dB, niveles hasta 1×1, imagen bien orientada). `?tc=0`. Mirar txcReport en el próximo informe.
- 408 (L5): batería (<60 % sin enchufar) o calor (cuenta fija cada 40 s >1,35× la de referencia) mantienen el tope de 30 de K8. `?bc=0`.
- 320 (L6): la transformación de vértices al fundir, con cuentas directas sobre las listas (memXform). No se pasó a un trabajador: copiar los datos cuesta lo mismo que la cuenta. ~45 mil vértices por destino.
- 407 (L7): límite de voces: 24 fuentes de ruido a la vez (16 en bajo) y 48 osciladores por cuarto de segundo (32); bucles y lo pulsado nunca. `?vz=0`. No se hizo la caché de sonidos sintetizados (cada uno de los ~40 módulos los crea a su manera).
- 052/406 (L8): animales a 1/2/4/8 imágenes según 30/70/130 m con tiempo acumulado (sin pantalla: 1.500 pensados, 9.000 saltados); arbustos de detalle (203) sin rehacer si el jugador no se movió 1,5 m; rocas escaneadas (218) cada vez más espaciadas (hasta ~30 s) si no encuentran nada, vuelve a 4 s al moverse 150 m. `?l8=0`.
- L9: claves numéricas en la rejilla de choques (002, `ck`), vector compartido en 268.
- 404 (L10): en la imagen del fondo lejano, Standard/Physical sin cambios propios se dibujan con un Lambert equivalente. En Atenas sin pantalla no hubo ninguno (lo lejano ya es Lambert/Phong): ganancia solo donde haya materiales físicos lejos. `?l10=0`.
- 219: informes nuevos en cambiosNuevos (flj, l10, anb, l8, voz, byc, l9, mem, txc).

## v436 (15/12) · M1-M10: cuarta tanda de ideas de juegos populares
- M10 (003 + 413): **fallo encontrado**: las lámparas no elegidas por 380 devolvían `visible = undefined` y three.js solo descarta con `=== false`, así que contaban todas (10-14 luces de punto en vez de 3/4/6) y cada cambio de número recompilaba los sombreadores. Arreglado en el getter de 003 (siempre true/false; las de otras escenas cuentan siempre). Ágora sin pantalla: Lambert pasa de 97 programas con 3, 4, 10 y 14 luces a 84 con 3 (los 6→ son de la pantalla de inicio/otras escenas). Además 413 quita `checkShaderErrors` fuera de #debug (getProgramInfoLog obligaba a compilar en serie: 3,9 s de 50 en el perfil). `?se=0/1`.
- M4+M5+M6 (410 + 410a): meshoptimizer 0.21 (MIT) en un trabajador: reordena índices/vértices, normales a 8 bits, colores a 8 bits si caben, índices de 16 bits, y simplifica las casillas lejanas de 383. Solo mallas fundidas (memMerged/mg6/zf) sin grupos ni atributos raros, 8 s sin cambiar. Atributos de 8 bits con getX/setXYZ que convierten (three r128 no lo hace). Sin pantalla, Ágora: 333 mallas, 5,6 → 3,6 MB, caché de vértices 1,69 → 1,60 por triángulo, 2 lejanas simplificadas (las piezas en caja casi no se dejan). Mismo aspecto en la captura. `?ml=0`, `?ms=0`.
- M7 (411): en el bucle de luces de punto de 004, cada luz se salta si el píxel está fuera de su alcance (mismo resultado); los materiales lejanos de 383 y el fondo de 404 no hacen el bucle (se encadena con su onBeforeCompile). No es luz horneada: lo lejano ya era Lambert por vértice. `?lp=0`.
- M9 (412): sombras guardadas: con una sola luz con sombra (el sol), su cámara se ajusta a una rejilla de 8 m; lo quieto se pinta en un mapa guardado (al moverse la rejilla, girar el sol o cada 1 s) y en cada actualización solo se pinta lo que se mueve y se mezcla (mínimo de profundidades). Probado forzando nivel alto con sombras: 9 repintados de lo quieto, 9 de lo móvil (~1.500 piezas), misma imagen que sin él. Prefijo sgd (MSG es el mensajero de 200). `?sg=0`.
- M2 (161): la caché de relieves guarda también las normales (8 bits) y no las recalcula. Segunda carga sin pantalla: buildIslands sigue en ~13 s porque lo caro ya no es el relieve sino construir templos, puertos y gente (código, no datos: no se puede guardar).
- M1 (piezas fijas congeladas) ya estaba: 374 (ESQ), 387 (QSB) y la congelación de 279/K11F. M3 (multitudes como datos) ya estaba: 370 (gente en la gráfica, sin huesos ni recolocar), 259 impostores y J7. No se añadió código.
- M8 (transparencias a media resolución): medido en el Ágora (~4 pantallas de transparencias por imagen, y la estimación exagera copias y partículas): una pasada aparte a media resolución costaría más de lo que ahorra. No se hizo.
- Pruebas sin pantalla: el navegador frena los temporizadores (página oculta) y el planificador da turno muy de tarde en tarde; para probar 410/411 hubo que llamarlos a mano. 410 encadena una malla tras otra con setTimeout sin esperar turno.
- La mancha negra en el Areópago de las capturas sin pantalla ya salía en v435 (no es de esta tanda).
- 219: informes nuevos (mlg, lpd, sgd, csw).

## v437 (15/12) · Modo Clase: 60 lecciones sobre escenarios existentes
- 414 (motor): modo aparte con su propia partida (`SAVE_KEY+'-clase'`, toma el personaje de la partida normal si existe), sin tutorial, guía de llegada ni vuelo de entrada; marcadores de NPC ocultos. Botones «Clase» en la portada (147, tercer botón tras Historia/Libre) y en la pantalla de inicio (`#goClase`). Tecla **L** o botón «📜 Lecciones (L)» abre el selector por categorías (pestañas con hechas/total); las lecciones de la otra época salen deshabilitadas («elígela en la portada»).
- Lección = `{id, at (id de PLACES), t, h (hora), intro, cast:[[nombre,papel,aspecto(CLS_LOOK),dx,dz]], cine:[3 rótulos], cs (escala de la órbita), sc:[líneas], learn, src}`. Flujo: fundido → `clsSpot` (8 rumbos a 7/5/10 m, libre, altura parecida, fuera del mar) → personajes entre jugador y escenario mirando al jugador → cinemática de 3 planos en órbita (clic/Espacio/Esc salta) → diálogo con cámara de conversación (`focus.kind='clase'`) → preguntas (se baraja; la 1.ª es la correcta; cuenta acierto a la primera) → tarjeta final con resumen, nota y fuentes; `state.clase.done[id]='ok/n'`.
- 415 (Atenas, 386 a.C., 40): Historia 6 (Maratón, Termópilas, Salamina, peste, Micenas, Treinta), Mitología 16, Política 6, Cultura 6, Etimologías 6. 416 (Roma, 80 d.C., 20): 4 de cada. Hablan personas de la época; lo posterior (arqueología, autores tardíos) va como «Narración». Cnosos usa las ruinas (`cnosos`, `cnosos_evans`), no los lugares del sueño (`kn_*`, suelo 800).
- 219: `clsReport` en cambiosNuevos. Probado sin pantalla en ambas épocas: selector → cinemática → diálogo → tarjeta, 0 errores; los 60 `at` resuelven con suelo razonable.

## v438 (15/12) · arreglos a partir del informe 28 (mini-PC, sin enchufar, después de J-M)
- Informe 28 frente al 27 (v432, antes de J-M): FPS medios por sitio 16,4 → 19,5; fotograma del juego 52,9 → 46,2 ms; llamadas 524 → 433; programas 247 → 121; mecánicas casi todas mejor. Malo: «Llegada a Egina» 12,4 → 3,1 FPS por UN tirón de 4,7 s (mediana 16,9) con 14 sombreadores nuevos; «decidir qué se ve» y las envolturas, 2 veces por imagen; columna «Gráfica (ms)» vacía.
- 400 + 417 (nuevo): con resolución < 0,95 (aquí 0,9) la lámina del escalado nítido (K6) pasaba por las ~25 capas del dibujo principal: ahora va directa a three.js (`RLT.L[0].fn`). 417, la capa más externa: todo dibujo de otra escena hacia una imagen intermedia (fotos de 339 y 402, retratos) va directo a three.js. `?di=0`. Sin pantalla con escalado forzado: 2 → 1 pasada por imagen.
- 003 + 380: las lámparas de los destinos se construyen en una escena aparte; M10 las marcaba `__ext` para siempre y contaban siempre como luz (posible causa de 3 → 6 luces de punto al llegar). Ahora se mira la escena raíz cada vez. Además, huecos de luces de punto fijos `LMP.S=4` en todos los niveles (antes 3/4/6 según el nivel: un cambio de nivel en marcha recompilaba todo lo iluminado). Sin pantalla, Egina/Delos/Naxos: 2-3 programas nuevos por destino y ninguno por número de luces.
- 279 + 219: 403 (K10) y 279 usaban a la vez el temporizador de la gráfica, y WebGL solo permite uno activo: 279 ya no lo abre si 403 tiene uno abierto, y la prueba usa el valor de 403 si 279 no midió.

## v441 (16/12) · P1-P10: mejoras propuestas («Qué podemos hacer para mejorar Nóstos?»)
- P1 (427, `?cr=0`): carga más rápida (`hash` memorizado y salida temprana en `lotSteep`). Herramientas de medida de la carga en `herramientas/pruebas/`.
- P2: limpieza de envolturas. 251 sustituye a propósito a `leyDestTick` (240) y ya no la envuelve sin llamarla; `comprobar.js` queda sin avisos. Inventario de interruptores y envolturas: `herramientas/interruptores.py` → `docs/interruptores.md` (86 interruptores; 816 envolturas sobre 456 funciones).
- P3, manchas negras en las colinas (Areópago/Acrópolis), dos causas distintas:
  - Cuñas negras hacia el origen (353, zonas fundidas). Las casas lejanas (354) cambian la forma de la malla original por otra más sencilla, con otro número de vértices por copia. La zona fundida seguía reescribiendo copias con la forma nueva en los huecos de la vieja: cada copia pisaba a la vecina y las apartadas por 264 (matriz a cero, en el origen) dejaban triángulos medio en el origen. Ahora la zona recuerda su forma (`R.g`), hornea siempre con ella y se deshace si la original cambia de forma (`zfValid`: «otra forma (354)»). Hallado ocultando hijos de la escena por mitades con el fallo a la vista: los triángulos malos estaban ya en los datos del procesador. 423 (`?gv=0`) solo cambiaba el momento en que ocurría.
  - Además, los tramos de subida (`updateRange`) ya no se pisan: se unen si el anterior no ha subido (353 `zfRange`, 418 `mdwRange`, 356 índice del terreno).
  - Grumos negros en las laderas (311, versiones sencillas de las piezas de ≥2.500 triángulos). La caja o silueta no tenía coordenadas de textura y usaba el material de la pieza completa, con relieve (`normalMap`): la normal salía inválida y la pieza, negra. Ahora, si la pieza tiene textura o relieve, la versión lejana es la simplificada de 354 (`hlDec`, conserva las coordenadas de textura); si no la hay, caja o silueta con una copia del material sin relieve ni textura y con el color medio de la textura (`cb3LowMat`). Venía de antes de las tandas nuevas (también con `?nuevo=0`).
- P4-P6 (428, `CDC`; `?pre=0` quita la prueba previa): Modo Clase para el aula. Prueba previa con las preguntas de la lección (sin corregir, «No lo sé»/«Saltar») y comparación «Antes x/n · ahora y/n»; repaso espaciado (1/3/7/14/30 días) con «↻ Repasar (n)»; fichas para el docente (objetivos, duración, preguntas con respuesta, narración, licencias, preguntas para debatir, fuentes), imprimibles una a una o por materia; informe para el docente, sección en el panel de progreso y exportación CSV. Fichas también en `docs/fichas_modo_clase.md` (`herramientas/fichas_clase.js`).
- P7: auditoría de citas, `herramientas/auditoria_citas.py` → `docs/auditoria_citas.md`. Comprueba libro/capítulo/verso contra los límites de 41 obras: 2.708 citas, 0 problemas, 1 aviso (Diodoro VIII 23, libro fragmentario).
- P8 (429): el ensayo «Licencias» de Atenas y de Roma explica las 50 misiones, el minijuego del ave, los órficos (laminilla de Hiponion, Platón Rep. II 364b-365a, Teofrasto Caract. 16, Demóstenes Corona 259-260, Derveni; el morado es solo un código del juego), los sueños del porvenir y el Modo Clase.
- P9 (430, `ACC3`): accesibilidad. Cambio de teclas, correr sin mantener Shift, «menos movimiento» ligado a `GF.reduced`, y modo lector de pantalla (regiones vivas y etiquetas en los botones de icono).
- P10 (430, `CUZ`; `?guia=0`): el primer cuarto de hora guiado. Cinco metas en una tarjeta plegable; a los 75 s sin avanzar ofrece ayuda; resumen a los 15 min. No sale en partidas viejas, ni en el modo Historia ni en el Modo Clase.

## v440 (15/12) · Vuelo de entrada sin tirones y minijuego del ave
- 227: el paso de tiempo del vuelo se suaviza (`vueloDt`: tope 0,1 s y media móvil 0,2) en la cámara y en la fase de alejarse; la inclinación del ala depende del giro por segundo, no por imagen (antes cambiaba con los FPS). `VUELO.free` permite seguir recto tras el minijuego; `VUELO.T1` alarga el aterrizaje si el ave acabó lejos.
- 426 (`AVJ`), causa principal de los tirones: 394 (PCL) y 420 (PSC) trataban `ui='vuelo'` como «calma» y gastaban más presupuesto de fusión/compilación justo durante el vuelo. Ahora `pclCalm`/`pscCalm` devuelven falso mientras `VUELO.on`.
- 426 minijuego: 10 % de las veces, al llegar al punto de despedida, la cámara se pone detrás del ave y se controla 40 s (WASD/flechas o arrastrar en pantalla táctil; Esc salta). 3 plumas; un golpe aturde 1,1 s. Recoger: ramitas de olivo (Atenas; Heródoto VIII 55, el olivo de Atenea) o laurel (Roma; Plinio HN XV). Esquivar: arpías (Hesíodo, Teogonía 265-269; Eneida III 209-258), aves del Estínfalo en bandada de 3 (Apolodoro II 5,6; Pausanias VIII 22,4) y sirenas con lira (Odisea XII). Cada encuentro muestra un dato con su fuente. Mejor marca en `localStorage` `nostos-avejuego-<modo>`. `?avejuego=1` lo fuerza (también en #debug), `?avejuego=0` lo quita; en #debug no sale si no se pide. Probado sin pantalla con `?vuelo=1&avejuego=1`: empieza, se juega, termina y aterriza, 0 errores.

## v439 (15/12) · N1-N10: quinta tanda de ideas de juegos populares
Medido sin pantalla en el Ágora (nivel bajo). Interruptores: `?md=0 ?ta=0 ?gv=0 ?qe=0 ?pp=0 ?dv=0 ?lv=0` (todos también con `?nuevo=0`). Filas nuevas en «cambiosNuevos» de la prueba.
- 418 (N1, `MDW`): dibujo múltiple. Las mallas de casilla fundidas (`userData.mg6`, en el mundo, LY = 0) se copian en depósitos (búfer que crece al doble, subida parcial con `updateRange`) por material + atributos + sombras; la original queda en la escena con `lySet(m,64,true)` (oculta, los demás módulos siguen encendiéndola o deshaciéndola). Al dibujar el depósito (`renderBufferDirect`, también sombras y fotos) se eligen los trozos con su original visible, en la escena, con LY = 64 y dentro del encuadre de esa cámara; los contiguos se unen; `gl.drawElements` se cambia por `multiDrawElementsWEBGL` (sin la extensión, bucle de drawElements). Hueco al deshacerse; depósito rehecho con > 50 % de huecos. Si otro módulo aparta la original (404 la pone en el fondo lejano: bit 32), sale del depósito.
- 418 (N2, `MDW.TA`): texturas en capas. De 118 depósitos, 111 eran el material Lambert+textura+color por vértice de 368 (`mtuTexMat`) que solo cambia de imagen. Ahora las texturas del mismo tamaño/repetición/codificación/filtros son hojas de un `DataTexture2DArray` (WebGL2; copia por lienzo 2D, filas al revés si flipY), un atributo `layer` por vértice y la matriz de la textura aplicada a las uv al copiar; material `mdwTA` con `onBeforeCompile` (`sampler2DArray mapArr`, `map_fragment` sustituido) y un `map` vacío solo para USE_MAP y la decodificación. Ágora: 118 → 44 depósitos (7 texturas de hojas, 89 hojas). Capturas con y sin `?ta=0`: iguales.
- 419 (N4, `QEE`): quietud escalonada sobre 387. Grupos quietos ≥ 4×Q imágenes y enteros a más de 40 m (esfera de 390 o `lplSphere` una vez, 12 por imagen): 1 de cada 8 revisiones; ≥ 10×Q, 1 de 16; turno al azar por grupo; en su turno fuerza `__qp` para que 387 no lo salte. Probado con Q=10: 702 + 5.172 revisiones ahorradas.
- 420 (N5+N6, `PSC`): sombreadores de toda la escena en paralelo. `gl.getProgramParameter(…,ACTIVE_UNIFORMS)` lanza un error propio si se está preparando aquí y `COMPLETION_STATUS_KHR` dice que no ha terminado: three.js ya guardó el programa en el material pero no espera (el siguiente `Pt` de un dibujo de verdad lo encuentra y pide sus uniformes). Solo materiales sin ningún programa (su primer dibujo lo rehace todo). Recorrido por trozos de toda la escena (2.000 objetos/imagen, 6.000 en calma), cola cercana (< 600 m) antes, 4 ms por imagen (12 en calma), vuelta cada 20 s. Sin `KHR_parallel_shader_compile` (sin pantalla no la hay) no se corta nada.
- 421 (N7, `DAV`): en `sail` sin el sueño de Ulises, a los 0,9 s (pantalla ya opaca) el jugador pasa al puerto de llegada y `PCL.jump` da 12 s de calma (394): el destino se funde y compila detrás de la pantalla. La llegada de siempre repite la colocación, pasa las horas y avisa. Probado: Egina, sin errores.
- 423 (N3, `GVV`): de 11.085 objetos que three.js recorre en el Ágora, 4.678 estaban en 945 grupos sin nada que dibujar (todo fundido o en capa oculta). Cada hijo de la escena se revisa por turnos (≤ 3.000 objetos por imagen, los vacíos cada 8); los vacíos se apagan solo durante el dibujo principal (cámara del juego); `lySet(…,false)` devuelve su grupo al momento (envoltura).
- 424 (`LSV`, encontrado con N9): three.js volvía a preparar 23-107 materiales por imagen (motivo: versión del estado de luces). El fondo lejano (404, `fljSlice`) dibuja la escena principal con sus luces: contaba lámparas de otras escenas (su `visible` es true, 003) y le faltaban las elegidas después de `fljStart`; alternaban 4 y 8 luces de punto (y existían ~18 programas Lambert de 8 luces). Ahora `fljVis` rechaza luces de otra escena y `B.lights` se rehace en cada trozo: 22,8 → 1,5 por imagen (sin N2), 106,7 → 1,4 (con N2). Mide `customProgramCacheKey` (prototipo).
- 422 (N9, `NSB`): mide MB/s y recogidas con `performance.memory` (Chrome solo lo da con detalle con `--enable-precise-memory-info`; si no, lo dice). Muestreo de memoria (CDP `HeapProfiler.startSampling`, 10 s, Ágora): 177-320 MB, de ellos la fusión del arranque (320 `memMerge`, una vez por destino) y la preparación repetida de materiales (arreglada en 424); el resto < 0,2 MB/s cada uno.
- 425 (N8, `MFZ`): solo medida. Envuelve `memMerge`, `mg6Build`, `ffBuild`, `ffFarMake`: sin pantalla, ~1,2 s en los 3 primeros minutos (destinos fundidos 406 ms). Guardar la fusión en IndexedDB (como el relieve, 161 `ICACHE`) se decidirá con el dato del mini-PC: si sale ~1-2 s, no compensa el riesgo de usar datos viejos.
- N10 (estudio, sin código): dibujar en un trabajador con OffscreenCanvas. three.js r128 puede, pero los ~420 módulos cambian la escena en el hilo principal en cada imagen y mezclan lógica con la página (diálogos, mapa, menús); habría que llevar escena, lógica y dibujo al trabajador y mandar la interfaz por mensajes. Ganancia máxima: solapar lógica (~10 ms) con dibujo (~35 ms) → ~22 % con una imagen de retraso; meses de trabajo y riesgo alto. Mejor seguir quitando trabajo del hilo principal (como N1-N3) y usar trabajadores solo para cálculos puros (ya: 410a, meshopt).
- Llamadas sin pantalla en el Ágora: 580 → ~500 con N1 (sin N2); con N2 los depósitos bajan 118 → 44. N3 no quita llamadas (quita recorrido): las dos medidas con/sin N3 dieron 511/594 y 490/483, ruido de la gente que se mueve.

## v442 (16/12) · Citas cotejadas con los textos en línea

- `herramientas/citas_en_linea.py` coteja el contenido de cada cita antigua con su pasaje en Perseus Digital Library (clones dispersos de PerseusDL/canonical-greekLit y canonical-latinLit en `../perseusdl`; `--descargar` los crea). Toma los nombres propios de la frase de la cita (o del paréntesis que la sigue en las listas de fuentes), quita las entradas «Autor, Obra n;» de esas listas y los busca en el pasaje exacto y en los vecinos.
- Resultado en `docs/citas_en_linea.md`: 544 casan en el pasaje exacto, 45 solo en los vecinos, 162 no casan, 77 sin texto, 1586 sin nombres que comparar.
- Revisadas a mano todas las que no casan y las vecinas: casi todas son límites de la criba (texto solo en griego, autor distinto, hecho sin nombre). Error real corregido: la sacerdotisa de Hera en Argos es Crisis (Tucídides IV 133), no Criseida (035).
- Plinio y Dion Casio también cotejados: Plinio vale por capítulo de Mayhoff, parágrafo o capítulo de Bostock (Perseus lat2 + eng1, este en TEI P4 con div1/div2); Dion Casio LVI-LXXX sale de la traducción de Foster (Gutenberg 18047, 11607, 10162, 10883, 10890; `--descargar` la baja a `perseusdl/dio_foster`). Revisadas a mano las 179 citas: corregida la de los jinetes de Lisipo (Plinio XXXIV 64, en 113).

## v443 (17/12) · Q: 10 de jugabilidad, 10 de optimización y 10 de gráficos

**Jugabilidad (431-434, prefijos qj/rmr/vch/exc/dlm/pmt/gvi/btx/hil/mnt/mfu/cdv; todo en `state.qj`)**
1. Rumores (431): seis por modo, con dos testigos cada uno; el veredicto (cierto, falso, exagerado, dudoso) se compara con la fuente.
2. Vecinos con horario (431): cuatro por modo, que cambian de sitio por la mañana, al mediodía, por la tarde y por la noche, con recados y una amistad que crece. Su agenda aparece en la Ficha del diario.
3. Excavación por estratos (432): dos pozos por modo; las capas se ordenan de arriba abajo y el hallazgo se entrega en su lugar.
4. Dilemas cívicos (432): cinco por modo (Isócrates XVII, Lisias VII y XXII, Leyes XI, Demóstenes XX; Frontino, Digesto…). Tienen consecuencias dos días después y crean reputación.
5. Préstamo marítimo (432): Lampis en el Pireo y Sulpicio Fausto en el Emporio; tres rutas con su interés. La vuelta o el naufragio se deciden el día pactado.
6. Guía de visitantes (433): unos viajeros de Rodas o de Gades te siguen por cuatro paradas con preguntas.
7. Búsquedas con el texto antiguo (433): se lee un pasaje de Pausanias, Ovidio, Marcial, Dion, Estrabón o Dionisio, y se encuentra el lugar con una foto (a menos de 170 m y mirándolo); si el modo foto aún está bloqueado (134), basta ponerse delante y pulsar «Estoy delante».
8. Hilo entre épocas (433): en Atenas, Teodoto te pinta un vaso. Lo guarda localStorage `nostos-hilo`. En Roma, Eros el anticuario de los Saepta lo vende 465 años después.
9. Notas en el plano (434): el botón ✎ clava notas y el botón 📜 muestra «lo que dice la fuente» (Heraclides Crítico, Tucídides II 15; Plinio III 66, Estrabón V 3.8), junto con lo recorrido.
10. Cuaderno de viaje (434): guarda miniaturas de las fotos (hasta 12, en `nostos-cuaderno-<modo>`), con lugares, notas, rumores, excavaciones, vecinos y el vaso. Se puede imprimir o descargar desde la Ficha.

**Optimización (435 y cargador en `construir.py`)**
- O1 Textos fuera del código: probado con acorn y no aplicado. Al sacar los 5.944 textos de 200 caracteres o más (1,9 M), compilar juego.js pasa de 214 a 222 ms (node, vm.Script). Lo que cuesta es analizar el código, no los textos.
- O2 Desglose de memoria (435): cada medición de la prueba añade `memoria` (montón JS, formas y texturas en escena y su peso estimado, copia de vértices en JS, guardado del navegador) y `cambiosInterfazPorS`. Atenas en el navegador de pruebas: 104.526 mallas, 48.687 formas, 10,3 M vértices, ~418 MB de vértices y ~265 MB de texturas.
- O3 Soltar la copia de vértices: no se hace. 292 vuelve a subir a la gráfica desde esa copia, y 353 la reescribe. La cifra de O2 dice cuánto ganaría hacerlo coordinado con ellos.
- O4 Olvidar destinos viejos: ya lo hacía 292 (suelta de la gráfica lo que lleva un rato fuera).
- O5 Gente en un trabajador: no se hace a ciegas. Los pasos chocan con las colisiones del mundo, que viven en el hilo principal. Primero hay que ver en la prueba (`tiempos`, 359) cuánto pesan los paseantes.
- O6 Interfaz quieta (435): el aviso «Hablar con…» solo se reescribe si cambia, y las piezas fijas de la interfaz llevan `contain`.
- O7 Menús sobre imagen fija (435): con el diario, el plano, la biblioteca o el cuaderno abiertos, la escena se dibuja tres veces y luego se deja quieta. Para desactivarlo, `?mf=0`.
- O8 Gente lejana como láminas: ya existía (259 figuras planas, 270 impostores de Blender en una malla).
- O9 Atlas de materiales: ya lo cubren el material único de color por vértice (368, 377) y el dibujo múltiple (418).
- O10 Caché de código de V8 (cargador): si en una visita anterior se vio que el servidor comprime juego.js (localStorage `nostos-src`, comprobado 45 s después de arrancar) o si lo sirve el modo sin conexión, se carga con `<script src>`. Así Chrome guarda el código compilado (en node, de 220 a 38 ms). Si falla, se usa juegoz.txt como antes. En el artefacto de Claude (un solo HTML) no aplica.

**Gráficos (436, prefijo gq, objeto GQQ, `?gq=0`)**
Prueba en el navegador (ambos modos, sin errores): diálogos de las diez novedades, nota en el plano, cuaderno e imagen fija con menús. El navegador de pruebas va en modo ligero, así que G6 no se ha podido ver.
- Ya existían y no se repiten:
  - G1 triglifos, mútulos y gotas (182, 193);
  - G2 entablamentos por distancia (193, a menos de 500 m);
  - G3 pintadas electorales y grafitos (214 W7, 236 V9), paredes con historia (217 X8) y umbrales (336);
  - G4 edad de cada edificio (342 G2);
  - G5 bronces con ojos incrustados (186) y brillo del mármol y del metal (181);
  - G7 boca que se mueve al hablar (128).
- Nuevos:
  - G6 mármol translúcido: a contraluz, los cantos del mármol se encienden con un tono cálido, dentro del sombreado de 181 (no en el modo ligero);
  - G8 suelos de mármol pulido en los interiores (204), con un reflejo fijo de la sala;
  - G9 gárgolas con cabeza de león en la sima de los templos de Atenas que hace `temple()` (los de Roma usan otro constructor y no las llevan todavía) (en el Partenón, solo en las esquinas), con chorros cuando llueve fuerte. Son dos dibujos en total.
- No hechos:
  - G7 cejas en las caras del sombreador (344/345): habría que rehacer el campo de la cara;
  - G10 trama en los cambios de detalle de casas y árboles: los materiales se comparten y las mallas están fundidas, así que no hay una distancia de corte por objeto que fundir (solo las figuras la tienen, 342 G1).

## v444 (17/12) · Pompeya en toda Italia (437, modo Roma)

- **Voces:** los personajes inventados del modo Roma, en la ciudad o en un destino de Italia o de Sicilia, tienen la opción «¿Qué sabes de lo de Pompeya?». Responden según su región, con su fuente. Hay unas 50: 24 en Roma y el resto repartidas por 16 regiones. A los personajes históricos no se les añaden palabras.
- **Gente:** los paseantes de los destinos italianos dicen frases regionales sobre la erupción (`VSB_BARK`).
- **Conversaciones:** tres nuevas en Roma (051), en el Emporio, la Subura y las termas.
- **Noticias:**
  - al llegar por primera vez a cada región, una noticia local (`VSB_NEWS`);
  - en Roma, cada 3 días, el pregón de los curadores de Campania, la epidemia, el sobrino de Plinio, la colecta y el vino;
  - después, a veces una familia de refugiados pide ayuda (Eusébeia).
- **Temblores:** en Campania y en Pompeya, de vez en cuando, la cámara tiembla un instante.
- **Misión «La hermana de Pompeya»:** Cornelia (Subura) → Marco el remero (Cumas y Bayas) → Sexto el escribano de los curadores (Neápolis) → Aulo Cornelio (Ostia, almacenes) → vuelta a Cornelia. Recompensa: 40 sestercios. Los cuatro personajes son inventados. Que los refugiados acabaran en Neápolis, Puteoli, Cumas, Nuceria y Ostia se basa en S. L. Tuck (2019).
- **Fuentes:** Plinio el Joven VI 16 y 20; Suetonio, Tito 8.3-4; Dion LXVI 21-24; Séneca, Cuestiones naturales VI 1 y 27; Tácito, Anales XV 22; Estrabón V 4.8, VI 1.6 y VI 2.8; Plinio el Viejo XIV 70 y XXXI 94.
- **Prueba en el navegador (Roma, sin errores):** misión completa de principio a fin, voces en Roma y en los destinos, 13 frases añadidas, noticias y temblor. `?vsb=0` lo apaga. Partida en `state.qj.vsb`.

## v445 (17/12) · Pompeya visible (438, modo Roma)

- **Ceniza:** manchas grises en el suelo y los tejados, y montones, en Campania, Pompeya y Cumas. Algunos días cae ceniza fina alrededor de la cámara; en Pompeya, siempre.
- **Campamentos de refugiados** en Capua y junto a Neápolis: tiendas, fardos, una hoguera con humo y 5 personas en cada uno.
- **Carros por la Vía Apia** (Capua, Samnio, Caudio y Nemi): carro con mula y dos caminantes que van y vuelven. Solo se animan a menos de 700 m.
- **Pompeya:** montículos de lapilli, bocas de túnel con postes y cestos, y cavadores con el pico en movimiento que buscan bienes enterrados. En una excavación sacan en andas una estatua de bronce. Suetonio (Tito 8.4) cuenta que los bienes de los muertos sin herederos se destinaron a rehacer las ciudades; los túneles de saqueo antiguos están documentados en la excavación.
- **Roma:** bajo un toldo de la Subura hay una familia de refugiados.
- Todo se construye la primera vez que se llega a cada sitio. `?vsb=0` lo apaga, igual que 437. Prefijo `pvx` (`vsv` ya lo usaba 391).
- **Prueba en el navegador (Roma, sin errores):** sitios campania, capua y pompeii, 3 carros, 12 cavadores. Las capturas no quedaron bien encuadradas porque la cámara de prueba cayó en otros puntos; falta revisarlo en partida real.
- **Prueba de rendimiento preparada:** el informe (219, «cambiosNuevos») incluye ahora oqzReport, gqReport, vsbReport y pvxReport. El artefacto se actualizó con juego.js, juegoz.txt e i18n (versión 437 del artefacto); los demás datos no habían cambiado.

## v446 (17/12) · Game feel 8-10 (439-441): veinte ideas de juegos famosos
Tres módulos nuevos (`?gf8=0` o `?nuevo=0` los apaga todos; panel «Sensaciones» con casillas, guardado en `nostos-gf8`). Los botones nuevos van en el menú de gestos (tecla ,), con las teclas 6-9.
- **439 (gf8):** viento guía hacia el objetivo (y soplo solo tras 9 s parado; opción «sin faros» oculta la baliza) · plano en las manos al mantener M (un toque abre el mapa grande; andas más despacio) · mano en la pared en tercera persona · música por capas (bordón, tambor al correr, lira cerca del destino, cadencia al llegar) · ráfagas de viento visibles · gestos de espera y respiración de la cámara.
- **440 (gf9):** niño perdido que llevas de la mano (si corres se suelta; Platón, Lisis 223a; Quintiliano I 1.8) · hidria o cántaro desde la fuente con equilibrio y derrames · sacudir árboles (hojas, flores, aceitunas; Varrón I 55) · miradores con rótulos y cita (Atenas: Museo, Pnix, Prómacos; Roma: Palatino, Tarpeya, Quirinal, Mecenas) · polvo en la ropa que se lava en baños y fuentes · cepillar al caballo.
- **441 (gfd):** examinar objetos en 3D (óbolo, ostrakon, lucerna, tabas, dado, estilo, fíbula, pesa, tésera, cuenta) · ocho destellos de hallazgos al día · la gente comenta cómo vas · mochuelo o gorrión que guía a un sitio sin visitar · canciones de trabajo (molienda, golondrina, remeros; «rex eris», nana) · siringa con las teclas 1-5 · aguzar el oído (desde el menú de gestos) · los maestros conocidos te saludan por tu nombre y devuelven el saludo.
- **Prueba en el navegador, Atenas y Roma, sin errores:** funcionaron viento, plano, ráfagas, niño, hidria, árbol, polvo y lavado, mirador (11 y 13 rótulos), examinar, hallazgo, pájaro, canción, siringa, oído, saludo y gestos de espera. **Sin comprobar:** los comentarios (no había gente cerca del punto de prueba), la llegada completa del niño a casa, los derrames de la hidria y el sonido de la música (la prueba no tiene audio).
- El informe de la prueba de rendimiento incluye gf8Report, gf9Report y gfdReport.

## v447 (18/12) · Jugabilidad R (442-444): diez mecánicas de juegos famosos
Cada actividad es una persona con E (como la tanda Q, 431) y se abre en un panel propio (`hjBox`; Esc cierra). `?hj=0` o `?nuevo=0` lo apaga. Partida en `state.qj.hj_*`.
- **442:** gabinete de ideas (Disco Elysium; 7 ideas por época que maduran con el tiempo real jugado, 3 huecos, efectos pequeños; «que gobiernen los que saben» frente a «la justicia es de todos»: Platón, Carta VII 326a-b y Protágoras 322c-d; en Roma, Cicerón, Sobre la república I 39 y I 51; botón en el menú de gestos) · duelo de adivinanzas (Monkey Island; las respuestas se aprenden al perder; Esfinge, Cleobulina, Safo de Antífanes, Heráclito, Teognis, Término de Gelio, la de Virgilio sin solución) · aduana (Papers, Please; pentecosté del Pireo, Andócides I 133-134; portorium del Emporio).
- **443:** estibar la bodega (Tetris; pecio de Kirenia, lingotes de Hispania) · ¿quién es quién? (Obra Dinn; Panateneas y salutatio, los nombres romanos delatan a esclavos y libertos) · fundar una colonia (Cities: Skylines; Hipódamo, Aristóteles, Vitruvio, Doce Tablas).
- **444:** perfumería (Potion Craft; Plinio XIII 7) · remar al compás (ritmo; las ranas de Aristófanes, el celeuma de Marcial IV 64; los pitidos se programan en el reloj de audio y la pulsación usa la hora del evento) · el copista (Pentiment; errores de copia y elegir lectura: «Lavinaque/Laviniaque», Eneida I 2) · año de escasez (Frostpunk; Lisias XXII, Tácito, Anales XII 43; las ideas del gabinete abren opciones).
- Prefijos: hj, gab, adv, adu, est, qeq, fun (colonia; `col` ya existía en 086), per, rem, cop, ham (escasez; `ESC` ya existía).
- **Prueba en el navegador (Atenas y Roma, sin errores):** las 19 personas aparecen; gabinete (ideas hechas tuyas, las dos opuestas), duelos, aduana (4 de 5), bodega, quién es quién (fijadas 3 y luego 6), colonia (75/100 en Roma), perfume (92), remar (98 % con pulsaciones a tiempo), copista, elegir lectura y escasez funcionan. El navegador de prueba va tan lento que el planificador y los temporizadores se retrasan: por eso la maduración usa tiempo real y el remo la hora del evento. **Sin comprobar** con jugador real: lo cómodo de los paneles en móvil y la dificultad.
- El informe de la prueba de rendimiento incluye hjReport1-3.

## v448 (18/12) · Decorar la casa a tu gusto (445)
- **Qué es:** colocación libre de objetos dentro de la casa propia, al estilo de Animal Crossing o Los Sims. Se suma a la decoración por categorías de 257 (suelo, paredes, muebles, figurillas), que sigue igual.
- **Catálogo:** 16 objetos por modo, con precio, explicación y fuente cuando la hay. Atenas: klismos (estela de Hegeso), kálathos (Jenofonte, Económico VII 6), crátera, telar de pesas, lira… Roma: cartibulum (Varrón, LL V 125), candelabro (Plinio XXXIV 11), pájaro en jaula (Catulo 2-3), telar (Suetonio, Augusto 73)…
- **Cómo se juega:** se compra al inventario; colocar gasta uno y quitar lo devuelve. Un fantasma semitransparente y un aro verde o rojo aparecen 1,4 m + radio delante del jugador, ajustados a 0,25 m. Teclas: R gira 45°, Intro coloca, X/Supr quita el más cercano, Esc termina. Panel con botones para táctil. Máximo 48 objetos.
- **Validez:** dentro de x ±11,7 y z ±14,7; no tapa la salida ni (en Roma) el impluvio; no se solapa con otros objetos colocados; y `resolve()` de 002 no debe mover el punto (paredes y muebles fijos). `isFree` no sirve aquí porque mira el terreno exterior.
- **Belleza:** valor de los objetos + variedad + habitaciones amuebladas. Tres umbrales (60/150/300) dan +1 kl cada uno, una sola vez.
- **Acceso:** menú de gestos (tecla ,) solo dentro de la casa propia; botón en «Decorar la casa» (envoltura de `decoOpen`); aviso la primera vez que entras (envoltura de `casaTravel`). `decoVisit` envuelto: la vecina comenta un objeto colocado (DCF_SAY).
- **Partida:** `state.casa.dcf[A|R]={inv,items:[{k,x,z,r}],lv}`, coordenadas relativas a CASA.X/Z. Se construye en un grupo propio (slowTick '445_decorar' por firma). `?dcf=0` o `?nuevo=0` lo apaga. `dcfReport()` en la prueba de rendimiento.
- **Probado** en Atenas y Roma: 14 de 16 colocados (2 chocaban con muebles fijos, como debe ser), giro, quitar, belleza 284/340, visitas y cierre; sin errores.

## v449 (18/12) · Sabidurías de Oriente en la Roma del 80 (446)
- **Origen:** la investigación «Filosofías orientales en Roma» (documento aparte). Solo lo que existía en el 80; nada de Mitra organizado, hermetismo, *Oráculos caldeos* ni maniqueos.
- **Cuatro personajes nuevos de `ROMA_NPCS`, todos inventados:**
  - **Antíoco**, astrólogo «caldeo», junto al Circo Máximo: Beroso, el horóscopo, las expulsiones, Trasilo y Seleuco, y las críticas de Carnéades y Cicerón.
  - **Hermón de Alejandría**, mercader de pimienta, en el Emporio: la ruta del monzón, brahmanes y sarmanes según Megástenes, Zarmanóchegas y la embajada de Taprobana.
  - **Aulo Papirio**, pitagórico de los Sextios, en el Campo de Marte: el vegetarianismo, Séneca (*Cartas* 108), el examen de cada noche y Nigidio Fígulo.
  - **Artavasdes**, armenio del séquito de Tiridates, en el Foro: la coronación del 66, los magos como sacerdotes, el dualismo de Zoroastro, Nerón y Mitra.
- **Formato:** cada uno lleva temas, examen y fuentes en `ROMA_SRC`.
- **Temas nuevos para personajes que ya había:** dos en `MORE.josefo` (las escuelas judías y Filón) y uno en `MORE.sarapion` (Isis leída como filosofía). Se han añadido fuentes de Josefo.
- **Posiciones y opciones:**
  - Las posiciones se fijan envolviendo `romaNPCs`.
  - `?sor=0` o `?nuevo=0` desactiva el módulo.
  - `sorReport()` aparece en la prueba de rendimiento.
- **Prueba:** se hizo en Roma. Los 4 aparecen colocados y los diálogos se abren con 5 temas y examen. No hubo errores.

## v450 (18/12) · Tracios en Atenas y en Roma (447)
Seis personajes inventados sacados del documento «Tracia: historia, cultura y creencias». Prefijo `trc`; `?trc=0` (o `?nuevo=0`) los quita.
- **Atenas:**
  - Dizas, sacerdote de Bendis, junto al Bendideion.
  - Sadalas, peltasta de Ifícrates, en el puerto.
  - Trata, nodriza, en el Ágora.
  - Mucasis, sanador de Zalmoxis, cerca del enfermo.
  - Se añaden a `NPCS`, `LESSONS` y `SRC`. Las posiciones se fijan envolviendo `placeNPCs` (solo fuera de Roma).
- **Roma:**
  - Bitis, gladiador *thraex*.
  - Mucapor, marinero de Miseno.
  - Los dos están junto al Anfiteatro Flavio. Se añaden a `ROMA_NPCS` y `ROMA_SRC`, y las posiciones se fijan envolviendo `romaNPCs`.
- Cada uno tiene 5 temas y una pregunta de prueba.
- `trcReport()` está en la prueba de rendimiento.
- Comprobado: 4/4 colocados en Atenas y 2/2 en Roma; los diálogos se abren y no hay errores.

## v451 (19/12) · Jugabilidad S: 10 propuestas inspiradas en juegos famosos (448-449)
Todo con el marco hj (442) y un inventario común `w10Inv()` (= `hjz('inv')`). Se apaga con ?w10=0 (o ?nuevo=0, ?hj=0). Fila nueva en la prueba: `w10Report1()` y `w10Report2()`.
- **448 Obras y oficios.**
  1. `tpl`: templo bloque a bloque (Minecraft creativo). Teodoro en el Hefesteion; Cayo Severo en el templo de la Paz. Órdenes dórico, jónico, corintio y toscano, con nota por basa, tambores y gradas.
  2. `ben`/`bns`: banco de trabajo 3×3 (crafteo de Minecraft). Materiales de vendedores, uno de ellos en Náucratis o en Alejandría, y pregunta de técnica.
  3. `mec`: mecanismos de Arquitas y de Herón (redstone). Se ordenan las piezas y una señal recorre la cadena.
  4. `hue` (W10HUE): un año de huerto con los meses de Hesíodo o los de Catón. La cosecha va al inventario.
- **449 Saber y viajes.**
  5. `orc` (W10ORC): problemas al estilo de los santuarios de Zelda. La sombra con el sol real del juego, el Menón, Delos y la corona de Arquímedes.
  6. `nav`: travesía día a día con viento según el mes y estrella nocturna (Sea of Thieves).
  7. `lee`: leer inscripciones reales, con el alfabeto ático y las abreviaturas latinas.
  8. `coc` (W10COC): cocina con despensa y método de cocción. La patina de «Apicio» se marca como licencia.
  9. `atl`/`atm`: atlas de los pueblos. Mercaderes del puerto desbloquean culturas del mapamundi (ATL_DATA con los 10 hechos); los tracios de 447 abren Tracia.
  10. `acu`: trazar un acueducto. Perfil de 13 puntos con zanja, túnel, muro o arcos, y nota frente al óptimo, calculado por programación dinámica.
- **Choques de nombres resueltos** con el prefijo W10: HUE, ORC y COC, y las funciones hueOpen y cocOpen.
- **QA rápida en Atenas y Roma:** los 12 manejadores y las 7 cajas abren, sin errores.

## v452 (19/12) · informe 29 (mini-PC, sin enchufar, v450, prueba completa)
- **Frente al informe 28** (v437), con la misma máquina:
  - Media de los 14 sitios: 19,5 → 23,1 FPS. Ágora 12,5 → 16,2; Partenón 13,4 → 16,3; Pireo 15,5 → 24,6; Dípilon 16,7 → 27.
  - El tirón de Egina desaparece: 3,1 → 15,9 FPS y peor imagen 4.773 → 193 ms.
  - La columna «Gráfica (ms)» ya sale: Ágora 42, Liceo 55, Partenón 52.
  - Peor: Academo 26,9 → 19,7, Liceo 17,2 → 14,5 y Melítide 25,7 → 21,8.
- **Causa de lo peor:** los triángulos de «casas y muros» en las afueras (Academo 46k → 328k, Hálade 223k → 530k, Liceo 199k → 372k).
  - Vienen de P3 (v441): las copias lejanas (>40-80 m) de las piezas pesadas con textura (311, `cb3Split`) usaban `hlDec` a 1/10 de su tamaño, con 800-1.600 triángulos por copia; antes eran cajas de 12.
  - Ahora `hlDec(G,div)` admite otra finura, y 311 usa 1/4; si sigue pasando de 400 triángulos, pone la caja con el color medio (`cb3LowMat`, sin manchas negras).
  - Sin pantalla, en la Puerta Hálade, esas copias pasan de ~330k a 3k triángulos. `?cb3d=10` vuelve a lo de la v441.
- **Sin tocar, pero a vigilar:** «Corriendo/A caballo/Volando» siguen a ~7 FPS (137 ms por imagen: bucle 83, fuera del bucle 53, igual que en el informe 28). En la prueba alterna, las filas «1 · casas con modelo completo» (Hálade, −13 ms) y «J7-J8» (Ágora, −6 ms) salen «empeora», pero dentro del ruido de la fila de control (±20 ms en Hálade).
- **Movimiento (v452b):** busqué qué se rehace al correr, sin pantalla, contando las subidas a la gráfica (`bufferData`) y quién crea las geometrías.
  - **370, gente en la gráfica.** `gpuMat` rehacía el material del tipo de figura si la primera persona de la lista traía otro (cada persona lleva el suyo). Al correr pasaba varias veces por segundo: clonar, soltar el programa (y volver a compilarlo) y, en `gpuList`, búferes nuevos. «Sombreadores nuevos 0» no lo veía, porque el número de programas no cambiaba. Ahora hay un material por tipo; los tintes ya iban por copia y la textura se pone en cada imagen, y `gpuList` solo cambia el material de la lista. `?gpm=0` vuelve a lo de antes. Sin pantalla, corriendo 8 s: 63 rehechos evitados.
  - **311.** Cada 500 ms reescribía y subía las matrices de las ~150 listas partidas, aunque nada cambiara. Ahora solo si la cámara se movió más de 3 m, y en cada lista solo si cambia qué copias van cerca (`E.sig`). `?cb3u=0` vuelve a lo de antes.
  - Las dos filas salen en el informe: «materiales hechos / reutilizados» y «repartos saltados».

## v453 (19/12) · revisión de rendimiento del código (450)
Sonda sin pantalla (`scratchpad/rev/probe_in.js`): cuenta recorridos de la escena, `updateMatrixWorld(true)`, subidas de búferes por dibujo, cambios de página, etc., 15 s quieto en el Ágora y 15 s corriendo. Hallazgos corregidos (cada uno con su interruptor):
- **279 `k11FreezeTick` (`?k11l=0`):** hacía `traverse` completo de hasta 350 grupos por fotograma solo para ver que nada se movía (~20.000 nodos/fotograma). Ahora lo ya congelado se mira por encima (grupo + hijos directos) y entero una de cada 6 vueltas; lo que lleva figuras animadas, una de cada 8. Informe: «repasos completos ahorrados».
- **270 siluetas lejanas y 261 manchas/sombras/brillos/espuma (`?rng=0`):** subían la lista entera (600 plazas × 3 búferes por tipo de figura) en cada fotograma aunque se usaran pocas. Ahora `updateRange` con lo usado (`gx7Rng`, global). Lo mismo en 369 (casas por tipo) y 370 (gente en la gráfica).
- **292 `frTick` (`?frb=0`):** cada grupo ya soltado se recorría entero cada 45 s para siempre; si no había nada que soltar, ahora espera el doble (hasta 6 min); se reinicia al volver.
- **311 `cb3Mats` (`?cb3m=0`):** recorría la escena entera de golpe cada 6 s en nivel bajo (tirón periódico); ahora a trozos, 250 hijos por segundo.
- **371 brújula:** `clientWidth` se leía en cada fotograma (fuerza recalcular la página tras tocarla); ahora cada 2 s o al cambiar la ventana.
- **450 barra de objetos (`?hbr=0`):** 091 y 097 tocaban la página en cada fotograma aunque nada cambiara; sin forzar, ahora 4 veces por segundo.
- Revisado y correcto (no se toca): `cullSkip` (una vez por grupo, `_cs`), 368 vegetación (ya con firma), `drawCompass` (ya con clave), rótulos perezosos de 309, humo de 342 (un material por bocanada, poco).
- Pendiente si hiciera falta: `qsbOne` fuerza `updateMatrixWorld(true)` de ~600 grupos por fotograma cuando cambian; `memMerge` sigue fusionando los primeros minutos; `pscOne` llama a `renderer.compile` varias veces.

## v454 (19/12) · Jugabilidad T: 10 propuestas más inspiradas en juegos famosos (451-453)
Prefijos y personas (todas con E; partida en `state.qj.hj_*`; `?w11=0` apaga la tanda):
- **451 `arq` Pincel y fragmentos (Minecraft, arqueología):** 4 montones de «Tierra removida» (Cerámico/Dípilon; Foro Boario en Roma). Limpiar con el ratón; ir deprisa raja el fragmento. 4 fragmentos → puzle de girar y encajar con el alfarero → reconocer estilo y fecha. Si tienes casa, la vasija va al inventario de decorar (445: `hidria` / `anforas`).
- **451 `tel` Tintes y telar (Minecraft, estandartes):** 3 encargos por modo con fondo + capas y tintes de precios reales relativos; nota y cobro menos tintes.
- **451 `col` Colmenas (Minecraft, abejas):** un año en 6 turnos; da `miel` y `cera` (inventario w10). Bonificación si hiciste el huerto (448). Funciones con prefijo `w11col…` donde chocaban (086 ya tenía `colSetup`).
- **452 `mir` Miradores (Zelda):** 4 por modo; giro de 16 s nombrando lugares (texto del letrero); ojo en el plano (gancho a `drawMap`, `mapV`).
- **452 `dbn` Dibujos del natural (Pokémon Snap):** complementa el cuaderno de 326 (también marca `state.seen['wa:'+sp]`). N dibuja si el animal sigue a la vista 2,6 s; estrellas por distancia/centrado. N consume la tecla solo si hay un animal (si no, sigue silenciando el sonido, 042).
- **452 `tes` Inventario del tesoro (Animal Crossing + diferencias):** paradosis con faltas, pesos o salas cambiadas y un objeto nuevo; vitrina de 6 donaciones desde el inventario w10.
- **452 `pal` Palabra del día (Wordle):** sustituye a la aduana propuesta, que ya existía en 442. Palabras de origen griego (Atenas) o latino (Roma); diaria por fecha real.
- **453 `exv` ¿Quién lo dedicó? (Obra Dinn):** solo ofrendas visibles en el 386 (posteriores al 480). Confirmación de dos en dos.
- **453 `rap` El rapsoda (ritmo):** F breve / J larga; Odisea I 1 y I 3; Metamorfosis I 1 y Geórgicas I 1, escandidos.
- **453 `xen` Lazos de hospitalidad (Stardew):** 5 anfitriones por modo, creados al acercarse (260 m, `xenEnsure`), uno en la ciudad y el resto en destinos; regalo + pregunta de etiqueta al día; téssera a 4, carta a 8, de por vida a 10.
- Informe de la prueba: `w11Report1/2/3`.

## v455 (19/12) · Jugabilidad U, Gráficos U, Optimización U (454-458)
- **454** (`?w12=0`): `tq` cadena de 8 trueques por modo (premio de decoración krater/estatuilla; `w12Place` busca en PLACES y si no con `qjAt`); `plt` pleito vecinal (Atenas: Dem. 55, muro, viñas y cebada; Roma: plazo de 11 días, cartas, querela, al estilo de Plinio) con objeciones; `fmb` fama por barrios (FAM ya existía en 131): niveles 3/8/15/25, descuento 5-15 % en `w10Buy`, regalo a 25.
- **455**: `stl` puesto en el mercado (tasa de xenos / alquiler de taberna una vez al día); `cas` plano 3×3 con patio y 7 reglas (Jenofonte y Olinto; Vitruvio VI 4); `agr` medir a pasos hasta el Dípilon o el Panteón (`gfHook` '455-agr'; salto >25 m o montar anula) y groma en Roma; `prr` perro propio: **el perro callejero ya existía (062)**; esto añade adoptarlo, nombre (Jenofonte Cyn. 7.5 / Columela VII 12.13), seguir, quedarse, olfatear (`gfHook` '455-prr').
- **456**: `obr` tragedia en 7 partes + peripecia (Poética) / 5 preguntas del Arte poética; `anf` ánforas por su perfil (Tasos, Quíos, Mende, Corinto / Dressel 20, 2-4, 7-11, Gauloise 4); `pap` papiros rotos (4 trozos por verso).
- **457** (`?g12=0`): parche de `fog_fragment` con uniformes compartidos (resplandor del sol en la niebla y color por hora y modo), terreno (cáusticas bajo el mar somero, escarcha en invierno al alba, anillos de lluvia en charcos), mármol (fresnel y destello), rocío en la hierba, vaho, estrellas fugaces (más en agosto) y halo de 22°. **6 de las 10 propuestas de gráficos ya existían** (cabecera de 457 las lista) y se cambiaron por estas.
- **458** (`?o12=0`): medido antes (cajas 5.153 en 20 s, 94 % desde cullRegister; 114 compilaciones en 20 s corriendo; 69 rótulos). O4 cajas por la de la forma (>3.000 vértices), O3 no compilar lo ya compilado, O2 fusión lejana solo quieto, O5 humo con bocanadas reutilizadas, O6+O10 rótulos perezosos y repartidos, O7 esqueletos lejanos cada 2-3 imágenes, O9 corriendo se aplaza lo no urgente. O1 y O8 medidos y descartados (trabajo necesario / ya por tramos).
- Informe de la prueba: `w12Report1/2/3`, `g12Report`, `o12Report`.

## v456 (19/12) · Personajes históricos U (459) y Eudoxo
- **459** (`?hpu=0`): 20 personajes históricos nuevos con lección, fuentes (SRC/ROMA_SRC) y marca de histórico; mismo esquema que 447 (posición en envolturas de `placeNPCs` / `romaNPCs` con `hpuSpot`: lugar de PLACES, personaje ya colocado `np:` o isla, y la ciudad como último recurso).
  - Atenas: Antálcidas (Esparta, Pórtico Persa), Tiribazo (Sardes), Agirrio (Pnix), Timoteo de Mileto (teatro), Filoxeno y Dionisio I (Siracusa), Arete y Teodoro (Cirene), Jenofonte (Olimpia), Hipócrates (Cos, junto a Pólibo). Hipócrates sustituye a Evágoras (en el 386 en guerra en Chipre, que no es destino).
  - Roma: Domiciano (Quirinal), Domicia Longina y Julia Flavia (Palatino), Nerva (Curia), Vero (junto a Prisco), Valerio Flaco (Apolo Palatino), Polla Argentaria (Templo de la Paz), Arria la Menor (Foro de Augusto), Haterio Tíquico (Termas de Tito), Régulo (Basílica Julia). Régulo sustituye a Carpóforo (cazador de fieras: choca con la regla de no violencia).
  - Las licencias (lugar o fecha) están en la nota de cada fuente.
- **Eudoxo**: 010 decía «nacido hacia el 390» y Teeteto (038) lo llamaba «un joven que trabaja con nosotros». Ahora 010 da las dos fechas (408 / 390) y sigue la tardía, y Teeteto ya no lo nombra.
- Informe de la prueba: `hpuReport`.


## v457 (19/12) · Ostia del año 80 (460) y correcciones
- **460** (`?ost80=0`): Ostia rehecha en su orden real (río al norte, mar al oeste), con distancias comprimidas a 0,4-0,6 (lo dice la estela `ost_escala`).
  - Calles de basalto: decumano (Puerta Marina → foro → Puerta Romana → Via Ostiensis), cardo (río → foro → Puerta Laurentina), Via della Foce y calles secundarias.
  - Foro sobre restos del castrum, con pórticos; templo de Roma y Augusto (sur, mármol); templo del norte sin dedicación (el Capitolio es de Adriano y no sale).
  - Teatro de Agripa (`theatre`, cávea hacia el decumano) y plaza porticada detrás con oficinas, sin mosaicos ni templo central.
  - Grandi Horrea (Claudio) y Horrea de Hortensio (patio de columnas); los cuatro templetes en podio común (dioses con «?»); área sacra con Hércules, templo tetrástilo y el relieve del arúspice.
  - Murallas de toba de 63-58 a.C. con torres y tres puertas con arco; fuera, Bona Dea, sinagoga (fecha discutida) y tumba de Cartilio Poplícola.
  - Termas pequeñas, panadería con molinos, puesto de la cohorte de Claudio (sitio inventado), castellum aquae, muelle con tres barcazas caudicarias, necrópolis de la Ostiensis y la Laurentina, salinas al este.
  - Barrio generado (semilla fija): insulae de 1-3 pisos de opus reticulatum con hiladas de ladrillo, tiendas y balcones, y domus de atrio. Todo fundido en una malla por color (unas 15 mallas).
  - Suelo de la ciudad allanado a 2,2 m (envoltura de `islandBase`) y los allanamientos del «pueblo» y el «sitio» bajados de 4 m a 2,2 (envoltura de `defineSimple`).
  - 28 estelas con fuentes; unas 115 casas (PSRC) y 4 personajes inventados con diálogo (`QJ.h.ost`): barquero lenunculario, codicario, guardia de la cohorte y pontífice de Vulcano.
- **Errores corregidos**: dos teatros (109 y 317) → uno; la estela de 317 ponía mosaicos en el 80; «suelos levantados» en `ostia_horrea`; el templo genérico «de Vulcano» (sitio desconocido) quitado; las 50 casas genéricas (`houses:-1`) quitadas. `ostia_corporaciones` y `ost_teatro` se conservan (misiones) con texto corregido.
- Informe de la prueba: `ost80Report`.


## v458 (20/12) · Tíbur del año 80 (461) y correcciones
- **461** (`?tib80=0`): Tíbur rehecha con su relieve real, comprimido. La ciudad está en una meseta unos 34 m sobre la llanura de Roma (en la realidad, más de 100). El relieve se cambia con una envoltura de `sqMount`, que va antes del cauce de los ríos.
  - Las alturas se miden desde `TIB_REF = 180`: el juego ya daba a Tíbur unos 180 m de altitud de base.
  - El Anio llega del este al nivel de la meseta, cae en una cascada (láminas de agua y espuma) a una garganta al norte de la ciudad y sale a la llanura hacia el suroeste.
  - **Santuario de Hércules Vencedor:** terraza sobre arcos al borde de la meseta, con pórticos de dos pisos en tres lados, teatro y templo octástilo. Tiene una rampa de la Via Tiburtina con galería cubierta (la via tecta; licencia: va junto a la terraza, no por debajo).
  - **Acrópolis y foro:** en la acrópolis, el templo redondo y el templo rectangular jónico. En el foro, la basílica, la mensa ponderaria y el Augusteum.
  - **Defensas:** una muralla solo en el lado este, con la puerta de la Via Valeria.
  - **En la llanura:** el puente Lucano (con plataforma), el mausoleo de los Plaucios, las canteras de travertino con bloques y un carro, las aguas Albulas y un tramo de arcos de acueducto.
  - Al otro lado de la garganta, la villa atribuida a Quintilio Varo sobre su terraza.
  - **Barrio:** unas 110 casas, casi la mitad de atrio.
  - Se reutilizan los constructores de 460 y sus contadores se separan al terminar.
  - 15 estelas con fuentes y 4 personajes con diálogo (`QJ.h.tib`): el guardián del templo de Hércules, la guardiana de la acrópolis, un carretero de travertino y un hortelano.
- **Correcciones:**
  - Había dos templos redondos (109 y 315); ahora queda uno. 109 y 315 se apagan cuando 461 está activo.
  - Se quitan el río recto de norte a sur, las montañas genéricas y las 30 casas genéricas.
  - En `tibur_travertino`, el transporte de la piedra pasa a ser «en carros por la Vía Tiburtina y en barcas por el Anio», según Estrabón.
  - En 112, el cantero ya no habla de «Hércules Saxano»: ese culto está atestiguado en canteras del Rin, no en Tíbur.
- Informe de la prueba: `tib80Report`.

## v459 (20/12) · Preneste del año 80 (462) y correcciones
- Nuevo módulo `462_praeneste_80.js` (`?pra80=0` lo apaga):
  - El relieve se rehace con un envoltorio de `sqMount`: llanura, ciudad baja, barrios en terrazas, ladera y ciudadela en la cumbre.
  - El santuario de la Fortuna Primigenia tiene seis niveles: terraza inferior, las dos rampas cubiertas, los hemiciclos con el pozo de las suertes, la terraza de los arcos con semicolumnas, la Cortina con pórticos dobles, y el graderío con el templo redondo encima.
  - Foro de la ciudad baja: basílica, sala del ábside (mosaico del Nilo), gruta de las suertes, hemiciclo de los fastos de Verrio Flaco, templo y erario.
  - Murallas poligonales, dos murallas largas y la ciudadela.
  - Llanura: Via Praenestina con tumbas, nogales, rosales y una villa.
  - 120 casas, 17 estelas y 4 personajes (`QJ.h.pra`). Informe de la prueba: `pra80Report`.
- `theatre()` (026) acepta `noScene` para hacer un graderío sin edificio de escena.
- Correcciones:
  - Había dos santuarios superpuestos, cada uno con su templo redondo (109 y 315). Ambos se apagan cuando 462 está activo.
  - Estela `sortes`: se nombra a Numerio Sufustio, se añade la miel del olivo y se corrige la burla de Cicerón («¿qué magistrado consulta las suertes?»).
  - Estela `fortuna_prim`: matiz de «primogénita de Júpiter» y la imagen con Júpiter y Juno niños.
  - Ático (109): se corrigen la frase de Cicerón y la fecha («hace casi dos siglos»).
  - 023: «este año» pasa a «hace poco».
  - 327: el niño de las suertes se coloca junto al pozo.

## v528 (27/12) · Personajes mudos y repetidos en Atenas y Roma (lo destapó la CI de la v527)
- **Claves repetidas en `QJ.h`:** Tarquinia (479) usaba `tq`, la de la cadena de trueques (454), y las colmenas (451) usaban `col`, la de fundar colonias (443). Los vecinos del trueque no contestaban y el agrimensor ofrecía colmenas. Ahora son `trq` y `abj`; `colZ()` recupera los años de colmenas guardados en `hj_col`.
- **Personas dobles:** `tqEnsure` y `xenEnsure` podían colocar gente antes de `qjSetup` en ordenadores lentos (y en la plaza, no en su sitio). Esperan a `QJ.ready`.
- `comprobar.js` falla si una clave de personaje o de partida se repite entre módulos o no tiene respuesta. `objetos.js` espera la respuesta hasta 15 s (la Venus del Panteón falló solo por lentitud del servidor: contesta bien).

## v527 (27/12) · Tebas, fase 4: el saber y los mitos («Sigue con ella»)
- `300t_dioses.js`: ocho escenas pintadas en muros y paneles (`TM_ESC`, pintor 2D `tmFig`/`tmLienzo`; se reconocen con tres respuestas), los dioses en bulto (`tmDios`, `tmTesta`) y ocho altares pequeños (`TM_GOD`): se deja una ofrenda, el dios aparece, contesta y pide un encargo (dar, aprender signos, trabajar, ir a un sitio, una fiesta, una esfera o una lección).
- `301t_esferas.js`: nueve esferas de sueño con el motor de 038 (segunda línea `copiar:` de `modulos.txt`): siete mitos y dos momentos de historia (Punt y el tratado con Hatti). Cada escena dice quién está (`lay`), qué objetos se ven (`ob`) y la cámara; entre decorados lejanos hay corte.
- `302t_saber.js`: ocho personas más (19 lecciones en total), la escuela de signos de Najt (tres clases con examen), trece cuentos de Dyedi, cuatro ensayos, curiosidades, cronología, Biblioteca y pestañas «Escenas», «Dioses», «Curiosidades» y «Cronología» del diario; el porcentaje de progreso cuenta lecciones, estelas, escenas, favores y esferas.
- Errores míos corregidos: las noches de Tebas se quemaban hasta el blanco (nadie devolvía `toneMappingExposure` a su valor, y 503 lo multiplicaba en cada pasada; desde la v524); grafitos griegos («Nicias es hermoso») en las casas de Tebas (236, 261); peñascos de granito negro en las laderas (206, ahora aclarados solo en Tebas).
- Las esferas: lo que se mueve lleva `noMerge`/`noInst`; si no, la fusión dejaba atrás la cabina de la barca. Los murciélagos (236) no salen durante un episodio.
- Prueba: `tebas.js` tiene dos partes más, `saber` y `esferas` (se pueden lanzar a la vez). Sin probar en móvil. Textos solo en español.
- Faltan: fase 5 (la Historia y el regreso) y fase 6 (viajes y Clase). El modo sigue «en construcción».

## v526 (27/12) · Tebas, fase 3: la vida («Seguir con la fase 3, la vida en Tebas»)
- **Módulos nuevos:** `295t_vida.js` (origen, trueque, comida, ropa, sueños, casa y arraigo), `296t_oficios.js` (seis oficios y los diez primeros pasos) y `297t_fiestas.js` (ocho fiestas, la barca del dios y el oráculo). Todo se guarda en `state.tv` (`tvz()`).
- **Origen:** Ugarit, Biblos, Canaán, Hatti, Alasiya, Creta, Micenas o Nubia. Cada uno trae cosas para cambiar, ropa de su tierra y un nombre egipcio. La pantalla de quién eres es propia (`pjDlg`).
- **Sin monedas:** `TV_COSAS` da el valor de cada cosa en décimas de deben; los precios son de Janssen (1975), redondeados. Pan, cerveza, verdura y casa son estimaciones, y el juego lo dice. `tvTrueque()` es la ventana común. El primer precio va inflado hasta que se pregunta el valor en deben.
- **Oficios:** contar en el muelle (números egipcios), ladrillos, raciones (como en el Papiro Rhind), agua para Deir el-Medina, campo según la estación y dibujo con la cuadrícula de 18. Una jornada de cada uno al día. Los de andar usan `tvRuta()`; la brújula los sigue por `guideTarget`.
- **Fiestas:** `TV_FI` lleva mes civil y día (un mes son cinco días). En Opet la barca baja de Karnak a Luxor de 8 a 13 h: su sitio sale de la hora (`tvRutaOpet`), así que aguanta los saltos de tiempo. La gente de la fiesta se crea al empezar y se quita al acabar (`evCrowd`).
- **Diario:** la pestaña «Forastero» pasa a ser «Tu vida». Mitos, dioses, curiosidades, guía, ficha y cronología quedan ocultas hasta sus fases (última línea de `fxJournal` en 295t).
- **Arreglo de la v525:** la barca de paso no respondía a la E en el modo Tebas (`egxAct` no aceptaba funciones), y los jeroglíficos no salían en los círculos de los retratos.
- **Prueba:** `tebas.js` hace un trato, una jornada de cada oficio, duerme, compra la casa y va a las ocho fiestas. Las distancias a pie de los nuevos personajes y de la casa también se comprueban.
- **Falta:** burro propio, amistades y pareja no están; los textos solo están en español. Siguiente: fase 4, saber y mitos.

## v525 (27/12) · Tebas, fase 2: la ciudad («Seguir con la fase 2, la ciudad de Tebas»)
- **Módulos nuevos** en `fuente/tebas/`: `288t_ciudad.js` (relieves pintados, pilonos con la puerta abierta, barcos del Nilo, estela de cima redonda, Karnak, Mut, camino de la procesión y Luxor), `289t_barrios.js` (muelle, mercado, unas 1600 casas, villa, talleres, ladrilleros, barca de paso, orilla oeste y Deir el-Medina con una casa abierta) y `290t_gente.js` (once personas con lección, pregunta y fuentes; 231 paseantes con frases propias; animales; Biblioteca).
- **Solo lo que existía hacia el 1250 a.C.:** la fachada de Karnak es el segundo pilono; no hay primer pilono, patio de los libios, quiosco de Taharqa, templos de Ramsés III y de Jonsu, esfinges de Nectanebo ni Medinet Habu de Ramsés III. Sí están enteros el templo de Amenhotep III (tras los colosos) y el Rameseo. Lo dudoso va en «Precisiones y dudas» y en la Biblioteca, «Sobre la ciudad del juego».
- **Personas históricas:** Bakenjonsu (en el año 30, segundo servidor de Amón) y Ramose (escriba de la Tumba, años 5 a 38). El resto son inventadas y así lo dice su ficha.
- **`tbKit` (286):** el juego de piezas de `tbBuild` (285) salió a una función común; la Tebas de Atenas y Roma se construye igual que antes.
- **Los relieves** los dibuja `tbTex` en 288t (solo en este modo). Los signos son adorno, no texto legible.
- **`TEB_OCC`** guarda las zonas donde no caen casas ni palmeras: al añadir un edificio, apúntalo ahí. `tebLugar()` coloca la estela y sus fuentes; `tebPon()`/`tebPonFin()` funden las piezas pequeñas por casillas.
- **Lo griego que traían los módulos comunes** (lecciones de los destinos, curiosidades, «tres óbolos», Sophía, greca de los marcos) se limpia al final de 290t y en 900t. Si se añade un módulo común, mirar que no traiga más.
- **Prueba** (`herramientas/pruebas/tebas.js`): ahora también recorre la ciudad a pie en una rejilla y comprueba que se llega a todas las personas y estelas, y abre todos los diálogos. Quitados dos fallos falsos de GitHub (aviso de `sw.js`, que allí no se construye, y la espera fija al andar).
- **Falta (fase 3):** origen del forastero, casa propia, oficios, trueque, ropa, comida, crecida y fiestas. El diario aún enseña pestañas vacías. Los textos solo están en español.

## v524 (27/12) · Tebas, tercera época: fase 1, la base («Sí, con Ramsés II»)
- **Qué es:** Tebas (Uaset) en el año 30 de Ramsés II, hacia el 1250 a.C. En la portada aparece una tercera tarjeta, cerrada y marcada «en construcción». Para verla antes de tiempo: `?modo=tebas&obra=1` (o `#debug`). De momento solo hay terreno: el Nilo, las dos orillas, palmeras, la montaña, el calendario y la partida propia.
- **Candado** (`513`): se gana al terminar los diez capítulos de la Historia o al decidir el regreso, en Atenas o en Roma; valen las partidas que ya lo hicieron. Cuando `TEB.obra` (513) y `TEBAS.obra` (000y) pasen a `false`, quien lo tenga ganado entra, y el modo docente enseña un botón para abrirla a la clase (`nostos-tebas`).
- **Paquete propio:** Tebas no carga el código de Atenas y Roma. `datos/tebas.js` = los módulos comunes que lista `fuente/tebas/modulos.txt` + los propios `fuente/tebas/*.js`, unidos por orden de nombre. `herramientas/tebas_huecos.js` escribe `000z_huecos.js`: versiones vacías de lo que los comunes nombran y no se incluye, más las funciones pequeñas de las líneas «copiar:». Tras cambiar un módulo común o la lista, ejecútalo; `comprobar.js` avisa si no está al día. `herramientas/dependencias.js` dice qué usa cada módulo.
- **En `Nóstos.html`** van los dos paquetes: con `?modo=tebas`, el principal se retira (`000_inicio.js`) y entra el de Tebas dentro de su propia función.
- **Partidas:** `EPOCAS` (013) reúne las claves de las tres épocas. La de Tebas es `tebas-1250-v1`.
- **Época** (`286t`): año civil egipcio de tres estaciones (ajet, peret, shemu; un mes son cinco días de juego), años por el reinado, sol a 25,7° N y casi nunca lluvia. Hacia el 1250 a.C. el año civil casi coincidía con el solar: la partida empieza con la crecida. No hay óbolos: el trueque llega en la fase 3.
- El arranque y la pantalla de carga salieron de `900` a `899_empezar_y_carga.js`, común a las tres épocas.
- **Arreglo de paso** (`511`): al recuperar una copia sin clave desde Roma, se recargaba Atenas.
- **Comprobado:** `herramientas/pruebas/tebas.js` (candado, entrada por la dirección, andar, plano, diario, guardado, y lo mismo en `Nóstos.html`), Atenas arranca, Roma pasa `solidez.js partidas`. Los textos nuevos solo están en español.
- **Fases siguientes:** 2 la ciudad (Karnak, Luxor, barrios, orilla oeste, Deir el-Medina); 3 la vida (origen, casa, oficios, trueque, crecida, fiestas); 4 saber y mitos; 5 la Historia; 6 viajes y Clase. Para la fase 2 **no** usar tal cual `tbBuild` (285): incluye obras posteriores al 1250 a.C. (primer pilono, quiosco de Taharqa, Medinet Habu, templo de Jonsu, avenida de Nectanebo).

## v523 (27/12) · Los tipos de letra, dentro del juego
- `herramientas/letras.py` baja los .woff2 y sus licencias OFL a `fuente/vendor/letras/` (256 KB: latino, latino ampliado, griego y griego politónico; de los jeroglíficos, solo los signos que usa el código). `construir.py` pone las básicas en la página (`@@LETRAS@@`) y el resto en `001_letras.js` (`@@LETRAS2@@`). Ya no se pide nada a Google.
- Al usar un jeroglífico nuevo hay que volver a ejecutar `letras.py`: `comprobar.js` avisa si falta alguno.
- Probado en `web/` y en `Nóstos.html`: todas las familias cargan y no sale ninguna petición fuera.

## v522 (27/12) · El cuadro del Vesubio, identificado
- `modelos/vesubio_noche.jpg` es «El Vesubio en erupción», de Antonio de Dominici, Museo del Prado. Corregidos el pie de la portada (037, 147) y los créditos.
- Datos de la ficha del museo: segunda mitad del siglo XVIII, óleo sobre lienzo, 76 × 102,5 cm, en depósito en otra institución; Dominici (Palermo, 1730 - Nápoles, 1794).
- **Por comprobar:** las condiciones del Prado para usar la fotografía (su web no es accesible desde el entorno).

## v521 (27/12) · Fase 2: créditos y licencia (los dos modos)
- **Licencia, elegida por quien dirige el proyecto:** código con MIT (`LICENSE`) y contenido propio con CC BY-NC-SA 4.0 (`LICENCIA_CONTENIDO.md`). Firma: «Proyecto Nóstos».
- **Créditos:** `fuente/creditos.json` es la única lista. De ella salen el artículo «Créditos y licencias» de la biblioteca (512, con botón «Créditos» en las dos portadas) y `CREDITOS.md`. Van también en `web/` y en GitHub Pages.
- **Relieve:** se añade el aviso que Copernicus exige; antes no estaba.
- **Arreglado de paso (134):** «Leer la biblioteca», en la portada, no hacía nada: la biblioteca sigue cerrada hasta la etapa 2 y eso la bloqueaba también antes de empezar. Dentro de la partida se abre por etapas, como antes.
- `modelos/vesubio_noche.jpg` quedó sin identificar (resuelto en la v522).
- `docs/publicar.md` › Privacidad: ahora dice que los tipos de letra se piden a Google.

## v520 (27/12) · Los treinta objetos que se borraban al empezar (los dos modos)
- **140:** `egxSetup` conserva todo lo que se colocó al construir las ciudades (antes, solo Creta y el Laurión). Vuelven 27 en Roma y 3 en Atenas.
- **Se ve lo que se anuncia:** barquero y barca en las dos orillas del Tíber (283, `traBarca`) y del Nilo (285); el pescador de Galilea tiene figura y red, y está en la orilla (estaba bajo el agua); el trigo de Cirta sigue la ladera; el pozo de Pompeya tiene boca y escalera. `traAgua(x,z)` da la altura del río más cercano; la barca que ya había en Ostia estaba hundida.
- **Prueba nueva:** `objetos.js` va a cada uno, pulsa E y pide un texto o un viaje. Se pasa también en GitHub.

## v519 (27/12) · Una sola Ágora en la Atenas romana (modo Roma)
- **Quitada la segunda Ágora** (234, `p10Athenae`), repetida unos 350 m al sur. La ciudad está entera en `195_atenas_romana.js`.
- **Pasado a la buena:** la Stoa de Átalo al este de la plaza, abierta al Odeón; el Hefestion al oeste, en la ladera, con escalinata (`atrHefesto`); el reloj que da la hora, en la Torre de los Vientos, con los nombres de los ocho vientos; y las estelas `roma_augusto`, `erecteion_r`, `stoa_atalo`, `hefestion_r` y `agora_romana`.
- **Templo de Roma y Augusto:** había dos, y el de 195 estaba al sur del Partenón. Queda uno, delante de la fachada este. El Erecteion también estaba dos veces, uno encima de otro.
- **Partidas anteriores:** quien leyó `templo_ares`, `puerta_atenea`, `ath_odeon_agora` o `ath_reloj_vientos` tiene leída la equivalente (`atrViejas`).
- **Reloj de la Torre de los Vientos:** no funcionaba en ninguna de las dos Ágoras. `egxSetup` vacía `EGX_OBJS` al empezar, después de construir los destinos. Lleva ahora `fijo` y el gancho de 140 lo conserva.
- **Encontrado y sin tocar:** por lo mismo faltan otros 27 objetos en el modo Roma (las barcas del Tíber en Ostia y del Nilo en Tebas, la cueva de la Sibila y la rama dorada en Cumas, el pozo de Pompeya, el Coloso de Rodas, el garum de Olisipo, la púrpura de Tarento, las termas y el Panteón por dentro…) y 3 en el modo Atenas (el cambista de Cnosos y las dos barcas de Tebas).

## v518 (26/12) · Estelas con nombre propio (los dos modos)
- **Siete identificadores repetidos, separados.** Leer una daba la otra por leída. Nuevos: `cos_asclepiadas` (312), `teb_procesion` y `teb_memnon` (285), `pom_plinio` (109), `apr_arco` (109 y 486), `ath_odeon_agora` y `ath_reloj_vientos` (234). El nombre antiguo se queda en la otra; en una partida ya empezada, la renombrada sale como no leída.
- **Cuatro estelas movidas.** `averno`, `cum_lucrino` y `cum_viveros` tenían el pie en el agua (se leían desde la orilla); `tir_dique` cambiaba de sitio al cargar y a veces caía dentro de una casa.
- La prueba de humo falla ahora si aparece una estela repetida.
- **Encontrado y sin tocar:** en la Atenas romana hay dos Ágoras. 195 construye el Odeón de Agripa, la Torre de los Vientos, el mercado romano con su puerta, el templo de Ares, el de Roma y Augusto y el Erecteion; 234 (`p10Athenae`) vuelve a construirlos, unos 350 m más al sur, con textos casi iguales, y además la Stoa de Átalo y el Hefestion. (Resuelto en la v519.)

## v517 (26/12) · Fase 1 de solidez: partidas, gráfica y pruebas en cada subida (los dos modos)
- **Partidas (013, `SAV`).** Antes, una partida dañada se sustituía por otra vacía sin decir nada, y si no se podía guardar tampoco se decía. Ahora hay cuatro copias por partida (`~min`, `~ses`, `~dia`, `~imp`, con formato `fecha|partida`); `loadState` abre la más nueva que se lea y deja lo dañado en `~rota`. `savPon` hace sitio si no cabe y, si ni así, lo devuelve todo. `save(true)` apunta también el sitio con una ventana abierta.
- **511 · avisos y copias.** Tira `#savAviso` (no se guarda / recuperada). «Cargar partida» › «Volver a una copia automática» (`savElige`). Al cargar otra partida, la anterior queda en `~imp`. Se guarda también al cambiar de pestaña (en el móvil no siempre llega `beforeunload`).
- **Arreglado de paso:** una partida descargada en Historia o en Clase se cargaba en el hueco de Libre. El archivo lleva ahora `clave`.
- **Gráfica (511, `GRF`).** Si se pierde el contexto WebGL: guarda, avisa y recarga en el mismo punto y modo (`SEG`, `nostos-seguir` en sessionStorage). A la tercera en 15 minutos no recarga solo y ofrece gráficos ligeros. No se repara en marcha a propósito: varios módulos guardan búferes y consultas propios (293, 279, 403…). 003 explica qué hacer si no hay WebGL (`#sinGrafica`).
- **Construcción.** `MOD` elegía los modelos comprimidos por la fecha del archivo, que cambia al clonar: una web hecha en GitHub habría pesado 18 MB más. Ahora mira la huella del original (`modelos/cc/origenes.json`). Las copias de 16 mallas de personajes son de antes de las caras nuevas y no se usan (se podrían rehacer con `comprimir_modelos.sh`).
- **GitHub.** `pruebas.yml` en cada subida; `pages.yml` publica solo si pasan y si Pages está activado.
- **Pruebas puestas al día.** `solidez.js` (nueva). La de humo no fallaba nunca y no recorría la Historia (miraba la partida vieja): ahora la termina, 11 capítulos en Atenas y 12 en Roma. La huella compara las estelas con 6 m de margen; referencias renovadas (eran de hace muchas versiones).
- **Encontrado y sin tocar:** siete identificadores de estela repetidos; leer una da la otra por leída. Atenas: `cos_hipocrates` (116 y 312), `dromos` (285, Tebas, y 310, Esparta). Roma: `plinio_viejo`, `arco_augusto`, `odeon_agripa`, `torre_vientos`, `memnon`. La prueba `humo_roma.js` señala además `tir_dique` dentro de una casa y tres estelas de Cumas en el agua (son del lago; por comprobar).
- Textos nuevos sin traducir.

## v516 (26/12) · Un solo teclado (mejora 5, los dos modos)
- **`002_teclado.js`** es el único que escucha el teclado de la página. Los demás archivos (~45) apuntan su acción con `tecla(id,nivel,'keydown',fn[,true])` y la quitan con `teclaFuera('keydown',fn)`. Los niveles están explicados en la cabecera. `comprobar.js` falla si otro archivo vuelve a escuchar por su cuenta (los campos de texto sí pueden, en el propio campo).
- Quien llama a `e.stopPropagation()` se queda la tecla de verdad; antes no frenaba a los demás oyentes de `window` y una pulsación podía hacer dos cosas.
- Arreglado de paso: con una ventana delante, T pasaba tres horas y J o M abrían otra encima; Esc abría el menú en vez de guardar la siringa o salir del mirador; Esc cierra ya cualquier ventana con botón «Cerrar» (`cerrar-ventana`; se han quitado las cuatro copias de 428, 506, 507 y 510); volando, C baja y ya no abre el códice; en el mar, Y abre primero el aviso pendiente; escribir en un campo no dispara atajos; Espacio pulsa el botón con foco en las ventanas.
- Las teclas y su significado son los de siempre, también las cambiadas en Accesibilidad.
- Prueba: `node herramientas/pruebas/teclado.js atenas|roma` (46 comprobaciones). No se han probado con teclas el mar, el buceo ni el modo Clase.

## v515 (25/12) · Estelas a las que no se llegaba (los dos modos)
- Movidas a tierra firme: `est_lago`, `gal_tariquea` (y el saladero) y el bosque de Massilia, que estaban bajo el agua. Puertas en las murallas sin ninguna: Cefalenia, Samotracia y la Dóride (312).
- Preneste (462): los pretiles tapaban las escaleras y las dos rampas cubiertas; ahora se sube hasta el templo redondo (`PRA_OPEN`, `addBox`).
- Paestum estaba cerrada: `ostWalls` (460) descartaba las puertas que caían en una esquina. Corregido en la función, que usan 18 ciudades.
- `ilerda_municipio`, `eme_anfiteatro` y `pom_estabias` ya eran alcanzables: el robot se quedaba corto.
- `misiones.js --destinos` recorre ahora casillas de 1,5 m y pide llegar a 6 m; ya no hay `--limite`.
- También: `nem_cesar` (fondo del lago de Nemi) a la orilla; el espigón de Olisipo arrancaba en el punto de desembarco; la avenida de los carneros de Karnak estaba 1,7 m bajo el agua (285, `sqMount`).
- Barrido completo de los dos modos (robot, a menos de 6 m de cada estela). Solo quedan las que no van a pie a propósito: Antírrodos y el faro de Ostia (islas), y 29 de Creta (el interior, por el poste «El camino del Ida», y el palacio soñado, por la esfera).
- El barrido no cabe entero en memoria: `--parte i/12`, como mucho dos navegadores; `--segundos N` para los destinos grandes (Tebas) y `--sin id,id`.

## v514 (25/12) · Un robot que termina las misiones (propuesta 10, los dos modos)
- **`herramientas/qa_visual/misiones.js`** (y `herramientas/pruebas/misiones_auto.sh`): acepta cada una de las 67 misiones, viaja, comprueba que hay camino a pie hasta cada sitio, falla una respuesta a propósito, cierra ventanas a destiempo y mira que acabe. No camina a tiempo real: busca el camino con las colisiones del juego y salta al final. Con `--destinos` comprueba si se llega andando desde cada puerto a todas las estelas. Detalle en `herramientas/qa_visual/LEEME.md`.
- **Lo que encontró y se arregló:**
  1. **303 · unas 25 misiones no se podían terminar desde el 29 de noviembre.** En las de varias preguntas seguidas, al acertar la primera, los botones de la segunda salían desactivados (se apagaban después de pintarla). Ahora se apagan antes.
  2. **303 · misión parada para siempre** si el aviso del último sitio visitado se cerraba con Esc, o si se guardaba ahí la partida. `miTick` avanza si ya están todos los sitios.
  3. **109 y 145 · Corinto, Éfeso, Antioquía y Falasarna:** la llegada por tierra caía en el mar (costa al oeste y llegada a −0,72·R), sobre un islote del que no se salía, y desde el puerto no se alcanzaban sus estelas. Llevan `arr` en tierra firme. **Si se añade un destino con `coast:[-1,0]`, hay que ponerle `arr`.**
  4. **312 `mfWall` · murallas sin hueco:** solo se abría la puerta si caía cerca del centro de un tramo. Ahora el muro se corta 7 m a cada lado de la puerta, entre sus dos torres. Se arreglan Lesbos, Milo, Rodas, Náucratis, Sición, Cime, Panticapeo e Itanos.
  5. **134 `capTime` · misiones de noche al empezar la partida:** la tecla T («pasar unas horas») sigue cerrada hasta la etapa 2, y la misión (o el temporal) pedía usarla. Ahora se abre sola cuando un paso pide noche o día, o hay temporal, y no se vuelve a cerrar (`state.capT`). El aviso de «Todavía no» la recuerda.
  6. **404 `fljCopy` · columnas que desaparecían en los niveles bajo y medio (desde el 15/12):** el fondo lejano calculaba mal la distancia de las piezas repetidas cuya esfera ya está en coordenadas del mundo (`chunked()` y las sencillas de 311), las mandaba al fondo estando cerca y allí se recortaban: el Artemision de Éfeso tenía el tejado en el aire. Ahora la esfera sale de los vértices de una copia. Comprobado solo en Éfeso, nivel bajo; no se ha vuelto a medir el rendimiento.
- Las 11 estelas a las que el robot no llegaba: ver v515.

## v513 (25/12) · Un episodio de 50 minutos para clase (propuesta 9, los dos modos)
- **Módulos 509 (`EPX_CASO`, los dos casos) y 510 (`EPX`, el motor; prefijo `epx`; `?epi=0` lo apaga).** Dentro del modo Clase: tarjeta en el selector de lecciones, o `?episodio=1` en la dirección, que entra en él al pulsar «Clase». Partida en `state.clase.ep`.
- **Fases:** cuatro preguntas sin corregir → encargo con cinemática (motor de 414) → investigación → un secreto que se cuenta o se calla → juicio (dos respuestas, cada una con dos pruebas, y lo más fuerte que hay en contra) → final → lo real y lo inventado → las mismas preguntas → debate → encuesta de 154 e informe.
- **Tiempo:** se elige 30, 40 o 50 minutos (`EPX_MIN`). Al agotarse el de investigar, el juez llama; se pueden pedir dos minutos más, una vez.
- **Cuaderno (L):** quién queda por escuchar, con «Ir allí»; pistas que se ponen frente a frente (`epxFace`, `epxPiensa`). Una sola luz verde.
- **Sin solución:** cada pista lleva un peso para cada pregunta (`K[id][2..3]`); una respuesta está bien apoyada si las dos pruebas suman 3. En Atenas, «es ciudadano» no llega nunca a 3, a propósito.
- **Docente:** guion imprimible en el propio episodio, línea en el informe del alumno y tabla en el panel de clase (162). `docs/guia_docente.md` lo explica.
- **Atenas, «¿Quién es Pancleón?»:** Lisias XXIII, leído entero en Gutenberg (6969). **Roma, «La hija de Vital»:** caso inventado sobre el de Petronia Justa. Del caso real solo se han cotejado en un buscador los nombres, los años 74-76, la discusión y el cambio de Telesforo; que no se conoce la sentencia es de memoria. Suetonio, Nerón 20, cotejado; Tácito, Séneca, Gayo y Tucídides, de memoria.
- Se descartó Lisias XXII (los vendedores de trigo): ya sale en el juicio de 010 y en una misión de 304.
- De paso: la bienvenida de «Metas» (276) saltaba en mitad de las lecciones del modo Clase; ya no.
- Probado con el robot en los dos modos: todas las pistas, las cuatro deducciones de cada caso, el suceso, el secreto, el juicio, el final, el informe, el panel, el aviso de tiempo y continuar una partida. A todas las personas se llega andando. **No lo ha jugado nadie de principio a fin: las duraciones son previstas.** Sin traducir.

## v512 (24/12) · Fluidez en ordenadores modestos: carga de Roma, parones y relieves (propuesta 6)
- **Medido sin pantalla, nivel bajo, en el contenedor de pruebas (no en el mini-PC).** Aquí no se pueden medir imágenes por segundo: la gráfica es simulada. Falta un informe de la prueba de rendimiento en el mini-PC.
- **Carga de Roma, de 172 a 37-39 s la primera vez y a 26-28 s las siguientes** (Atenas, 35 → 33 y 24). `applyFlats` (001) gastaba 137 s: lanzaba 169 rayos por edificio contra ciudades enteras fundidas, triángulo a triángulo. Ahora `FLATX` reparte los triángulos en casillas de 3 m. Los 233 rellanos de Roma salen idénticos con los dos métodos. `?fx=0`, lo de antes.
- **Relieves con sombreado plano desde la segunda visita (161, fallo antiguo).** La caché guardaba las normales antes de que 292 las calculara: 12 de 60 destinos en Atenas y 17 de 60 en Roma. Ya no se guardan ni se leen: se calculan al ver el destino. Tras el arreglo, 0 de 60 en los dos modos, en la primera y en la segunda carga.
- **Memoria al acabar la carga:** Atenas 931 → 780 MB; Roma 1.166-1.193 → 1.040-1.062 MB. La caché del relieve se suelta una vez guardada; los relieves pierden `uv` e índices repetidos al acabar la carga (508, `trmSlim` de 320); las normales de rellanos se aplazan (508).
- **Parones al fundir destinos lejanos (320).** `memMergeG` es un generador: 5 ms por imagen jugando, 30 en menús; si te acercas antes del cambio, se abandona. El peor parón pasa de 328 a 52 ms (Atenas) y de 146 a 39 ms (Roma), con el mismo trabajo total y el mismo resultado (piezas, mallas y vértices). La limpieza de las listas grandes (`memSweep`) va aparte, cada 8 destinos. `?mt=0`, de golpe. La fila «destinos fundidos» de 425 solo mide el modo de golpe; lo nuevo sale en `memReport`.
- **508** añade una fila a la prueba de rendimiento: segundos de carga y en qué se van, caché, memoria. `?flu=0` apaga lo de ese módulo.
- **No hecho: construir los destinos al viajar.** Obligaría a rehacer paredes, suelos, estelas, personajes y misiones de cada destino, y la carga ya no se va sobre todo ahí. En Atenas `buildIslands` sigue siendo lo mayor (12-20 s aquí), pero la mitad es calcular el relieve, que desde la segunda visita sale de la caché.

## v511 (24/12) · Gente que te recuerda: treinta personajes con memoria (propuesta 4, los dos modos)

- **Módulo 507 (`507_treinta_con_memoria.js`, `PRM`, `?prm=0`, `state.prm`).** Quince personas por época, todas ya existentes, en cinco hilos de tres (`PRM_H`). Cada una tiene un problema propio (`PRM_P[id]`): `t` lo cuenta, `si` añade un párrafo según lo decidido con otra, `o` son tres consejos `[clave, lo que dices, respuesta, lo que dirá otro día, opinión, {a quién llega: [cuánto, frase]}, requisito]`, `src` lo que se sabe.
- **Memoria.** En el diálogo, `¿Te preocupa algo?` es la primera opción. Quien ya te conoce no vuelve a presentarse: el saludo cuenta qué pasó con tu consejo o lo que ha oído de otra persona (`prmNews`, `prmHello`). 99 ecos entre personajes.
- **Opinión** (`prmOp`, de -3 a 3): se calcula siempre desde las decisiones, no se guarda. Cuentan también los votos de la Asamblea y del Senado (`vo`) y haber resuelto las tablas quemadas (Atrecto, Quintiliano). Con -2 no te cuentan lo suyo hasta que te explicas. Si el consejo salió regular o mal, se puede cambiar una vez («He pensado mejor lo que te dije»).
- **Requisitos (📜)**: haber hablado con alguien, haber aprendido su lección o haber decidido algo con otra persona. Se dice qué falta.
- Al cerrar un hilo sale su desenlace (`prmEnd`; `ok` si las tres opiniones propias suman 4 o más). Los finales no nombran decisiones concretas, para valer con cualquier combinación. Los premios esperan a que se vuelva a caminar.
- **Esc → «Gente que te recuerda»** (`prmBook`): hilos, qué piensan de ti y botón «Señalar» (luz verde). Informe `prmReport` en 219. Registro docente: `memoria`, `memoria_hilo`, `memoria_explica`.
- `prmBody` marca los párrafos con `data-lbr` para que el nivel de lectura breve (148) no esconda medio problema.
- **Fuentes.** Cotejado en traducciones de Gutenberg: Suetonio (Claudio 25, Tiberio 7, Tito 8), Lisias 10, Fedón 59b, Teeteto 143-148, Josefo VII 6, Epicteto I 18, Plinio el Joven sobre Arria y Fania. De memoria: Isócrates 13 y 17, Lisias 24 (detalle del caballo), Demóstenes 36, resumen antiguo del Pluto, Aristóteles (Constitución 41, Retórica I 7), Plutarco 187B, Pausanias I 27, la lápida de la nodriza de Hipóstrata, Cicerón A Ático XIV 9, Paulo, Marcial, Quintiliano, Musonio 3-4, Tácito XVI.
- **Licencias.** Las escenas son inventadas, también con personajes históricos. La lámpara de Epicteto le pasa aquí de joven.
- Probado con el robot abriendo los diálogos directamente: las treinta conversaciones, el rechazo, el cambio de consejo, los finales y la lista. No se ha jugado a pie. Textos sin traducir.

## v510 (24/12) · Las tablas quemadas: el gran misterio (propuesta 3, modo Roma)

- **Módulo 506 (`506_las_tablas_quemadas.js`, `GMI`, `?gmi=0`, `state.gmi`).** Una red de documentos falsos aprovecha que las tablas del Capitolio ardieron en el 69 y que Tito confirmó de golpe los beneficios antiguos. Doce documentos en doce ciudades; empieza con Elvio Cándido, en el Tabularium, y acaba en la Curia.
- **Cómo se juega.** En la mesa (`gmiDesk`) se une una línea del documento (`L`) con un saber (`GMI_F`), y se decide si lo desmiente o lo explica (`gmiTry`; soluciones en `ok`). Los saberes se aprenden hablando (`S`) y valen en cualquier ciudad: Aquilea se resuelve con lo de Pompeya, Éfeso con lo de Alejandría, la Sila con lo de Roma, Antioquía con lo de Ostia o lo suyo. Tarraco es auténtico y parece falso. Pista al segundo fallo y otra al cuarto.
- **Final (destripado).** El falsificador es Cándido, quien hace el encargo: las cartas de quien juega le enseñan los fallos. Todos los falsos, y sus cartas, llevan una hoja de hiedra tras la fecha (`GMI_IVY`, visible desde el principio). Hay que compararla (`gmiCompare`), acusar (`gmiAccuse`), dar tres pruebas con `1` en `GMI_C` y explicar el motivo.
- **La Sila**: el documento es falso, pero el derecho es verdadero. Se decide qué contar; la mejor salida pide haber leído el mojón.
- Tres lotes (`GMI_LOT`): el siguiente se abre por carta al acabar el anterior. Una sola baliza verde. Expediente: Esc → Expediente. Informe `gmiReport` en 219. No sale en el modo historia.
- **Fuentes.** Cotejado en traducciones de Gutenberg: Suetonio (Vespasiano 8, Tito 3 y 8, Nerón 17, Claudio 41, Augusto 31) y Plinio XIII 74-80, XXXVI 14 y 48. De memoria: Tácito, Dion Casio, Estrabón, Macrobio, Dion Crisóstomo, 2 Macabeos, Dionisio, Paulo, CIL X 8038 y las parejas de cónsules.
- **Licencias.** Personas, documentos y trama inventados. El latín y el griego de los documentos están escritos para el juego. Las hojas de hiedra eran un adorno corriente; aquí son la firma.
- Textos sin traducir. En modo Atenas no hay misterio equivalente.
- Antes de cerrar: los premios (fama, etc.) esperan a que se vuelva a caminar (`gmiPrize`/`gmiPrizes`), porque la tarjeta de nivel tapaba el diálogo siguiente. Tres personajes (Hermias en Ostia, Titio Modesto y Sentia Secunda en Aquilea) estaban en recintos cerrados y se movieron; una inundación por `isFree` confirma que de los 36 puestos se sale andando al menos 60 m.
- Probado con el robot, saltando de puesto en puesto: toda la historia, por tramos. No se ha jugado entera a pie.

## v509 (24/12) · Voces como en Animal Crossing (propuesta 8, segunda mitad)

- El usuario descartó las voces artificiales (Piper) y pidió el balbuceo de Animal Crossing. Se rehace D1 en `335_dialogos_vivos.js`: `dlvSil(c,v)` fabrica cada sílaba (consonante + vocal) con suma de armónicos y la guarda; `dlvCorta` saca la sílaba que se está escribiendo; `dlvVoz` da tono y prisa fijos por persona a partir de `vzProfile` (160); `dlvDi` pone la melodía (baja en la frase, sube al final de las preguntas; acento de tono en Atenas, de fuerza en Roma).
- Con voz, el texto se escribe a unas 60 letras por segundo (antes 110). Si el texto lleva «comillas», solo suena dentro de ellas; los carteles y objetos ya no murmuran. Calla si se está leyendo en voz alta.
- Se quita en el ⚙ del diálogo («Voces por sílabas al hablar»). Sin archivos.
- **Sin probar en el juego, por petición del usuario**: solo construcción, revisión automática y cálculo de las sílabas fuera del juego.

## v508 (24/12) · Que se oiga cada lugar (propuesta 8, primera mitad: el ambiente)

- **Módulo 505 (`fuente/codigo/505_sonidos_de_verdad.js`, `SON`, `?son=0`).** Primeras grabaciones de verdad del juego; antes todo era sintetizado y los sonidos por zona (115, 138) solo existían en el mapa principal.
  - **Fondos en bucle** (`sonCama`; hasta 4 a la vez, 2 en nivel bajo): olas, muelle, río, arroyo, cascada, fuente, gentío, fuego, abejas, ranas, cencerros y viento en las hojas. Al empezar a sonar olas, fuente y ranas, se desconecta el ruido filtrado que las imitaba (`sonSuple`; `sonVuelve` lo devuelve al apagar la opción).
  - **Voces sueltas** con dirección y distancia (`sonAt`): animales de `FAUNA`, yunque, cincel, sierra, hacha, puerto, y pájaros por región (`paiOf`), mes y hora (`SON_AVES`). En Roma, de noche, carros.
  - **Dónde** (`sonSitios`): nombres de `PLACES`, objetos de `EGX_OBJS`, `I.port` si hay mar delante y, en pueblos sin taller señalado, dos casas fijas como herrería y carpintería (invención verosímil).
  - Los sintetizados (gaviota, perro, gallina, gallo, yunque, autillo) usan la grabación si ya está en memoria; si no, suenan como antes.
  - Avisos «Escucha» una sola vez (`SON_OYE`, `psSeen('son:…')`). Textos nuevos sin traducir.
  - Opción en Ajustes → Sensaciones: «Sonidos grabados». Respeta `ACC.noAmb` y el sonido apagado. Informe: `sonReport()`.
- **Paquete `modelos/sonidos.bin` → `datos/sonoz.txt`** (1,5 MB, 76 MP3), hecho con `herramientas/sonido/hacer_sonidos.py CARPETA`. Todo CC0 de Freesound vía FSD50K; el script se niega si una licencia no es CC0. Créditos en `modelos/sonidos_creditos.json` y en el ensayo «Licencias históricas». **Al actualizar el artefacto hay que subir también `datos/sonoz.txt`**; sin él suena lo de antes.
- **Sin escuchar:** los sonidos se eligieron por ficha, etiquetas, medidas y espectrograma. Falta que alguien los oiga: volumen, repetición y si alguno desentona.
- **Licencias de juego:** la corneja puede ser de una especie americana; el murmullo es de gente de hoy, filtrado; en Atenas los rebaños no llevan esquila por falta de fuente segura.
- **Citas** cotejadas en Plinio (Bostock): X 46, X 53, X 114, X 121-123, XI 68 y XI 121. De memoria, sin cotejar: Aristófanes (Aves 471-475 y 488-492; Acarnienses 552-554; Ranas 209), Odisea V 66, Aristóteles HA IX 40, Fedro II 7, Horacio Sát. I 5, Marcial XII 57 y la Tabla de Heraclea.
- **Pendiente (segunda mitad): voces grabadas.** En huggingface.co (Piper) hay una voz masculina en español de España con datos CC0 (`es_ES-davefx-medium`), una mexicana de dominio público (`es_MX-ald-medium`) y dos con CC BY (`es_ES-sharvard-medium`). Son artificiales. Decide el usuario.

## v507 (24/12): paisajes propios (propuesta 7, segunda mitad)

- Módulo nuevo `504_paisajes_propios.js` (`PAI`, `?pai=0`, prefijo `pai`). Usa las regiones de 222 (`BIO.M`); `PAI_R` describe las 16 y `PAI_X` lo propio de un destino concreto (silfio en Cirene, esparto en Cartago Nova, rosas de Paestum…). `paiOf(I)` da la mezcla.
- **Árboles**: durante `destTrees`, `placeModules` reparte los árboles ya plantados entre las especies de la región (`t`), según su posición. No gasta `R()` y no mueve nada. Corrige también `TRG`, para que «Mirar con atención» diga la especie. Especies nuevas en `BQSP` y `TREE_DEF`. Los destinos con bosque propio (`FORESTS`) no cambian.
- **Matorral** (`PAI_B`, 15 plantas): en parte de las casillas de `gdCell` (115), que pasan a `k=3`. Se rehace en `gdTick`. Papiro y juncos, solo junto al agua.
- **Hierba**: color por estación (`h`), cantidad (`hd`), color de las matas (`mt`) y del suelo cercano.
- **Cultivos** (`PAI_C`, 24): hasta 5 parcelas por destino (3 en gama baja), buscadas por `paiSites` en suelo libre y poco inclinado. Cambian con el mes. Se construyen al llegar y se quitan al salir. A más de 75 m de la gente donde están los tres trabajos de 502.
- **Luz** (`l`): color y fuerza del sol y del cielo, solo de día y al aire libre.
- Plantas con `paiGeo`: piezas sencillas con color en los vértices y un solo material. Las hojas llevan las dos caras en la geometría (con `DoubleSide`, la de atrás sale negra).
- Comprobado en los 188 destinos: ningún edificio dentro de una parcela. Sin parcelas: Delfos, Melos, Samaria (muy inclinados o sin sitio) y el Etna (222 lo marca como cumbre sin plantas) y Caledonia (a propósito). Coste con una parcela delante: unas 11 llamadas de dibujo y 15-35 mil triángulos más (la viña baja, 122 mil antes de aligerarla; sin volver a medir). Construir las parcelas: mediana de unos 10 ms, 150 en el peor caso. Sin medir en un Chromebook ni en un móvil.
- Los textos nuevos están sin traducir. Citas de Plinio cotejadas con la traducción de Bostock (Gutenberg): corcho, abedul, acacia, almáciga, ládano, adelfa, tomillo, retama, esparto, silfio, Bizacena, farro, almendro, higos, dátiles, azafrán y viñas altas. Sin cotejar: nabos, helecho, brezo, lino, granado y las de otros autores (Heródoto, Teofrasto, Estrabón, Columela, Catón, Cicerón, Virgilio, Ovidio, Dioscórides, Plutarco).

## v506 (24/12): noches legibles (propuesta 7, primera mitad)

- Módulo nuevo `503_noches_legibles.js` (`NOC`, `?noc=0`, prefijo `noc`). Antes, más del 90 % del suelo salía casi negro a las 23 h, también con luna llena.
- **Luna de verdad**: `nocLuna(fase)` sigue el camino del sol, retrasada según `visMoonPhase()`. Sale, se pone y alumbra según su fase y su altura.
- **Luz**: envoltura exterior de `updateSky` con los valores de `NOC.c` = [mínimo, mínimo con luna, luz alta sin luna, luz de luna, exposición]. `NOC.den` (0-1) añade claridad entre muchas casas. Las nubes la bajan. No toca interiores, cuevas, sueños ni inframundo (`nocFuera`).
- **Ventanas** (una malla, 900 como mucho; 300 en gama baja): en las casas de Blender van sobre sus ventanas reales (`nocVent` copia las medidas de `herramientas/blender/edificios.py`: si cambian allí, hay que cambiarlas aquí); en las ínsulas de 460, también en su sitio; en las demás casas, a ojo. `nocCasa` apunta las casas de 460 y 483, que no llevan `house` en `footprints`. `VIS.win` (089) queda oculta. `nocHora` dice qué parte sigue encendida.
- **Lucernas** en algunas puertas de los destinos (entran en `TORCHES`) y **charcos de luz** pintados en el suelo (64 como mucho; 20 en gama baja).
- Medido a las 23 h (suelo, mediana 0-255): Partenón de 4 a ~60 con luna y 34 sin ella; Corinto de 1 a ~50 y ~33. Subura: de 93 % casi negro a 10-20 %. Mediodía e interiores, iguales. Hasta unas 22 llamadas de dibujo más. Sin medir en un Chromebook ni en un móvil.
- Falta la segunda mitad de la propuesta 7: vegetación, luz, color y cultivos propios de cada región.

## v505 (24/12) — Cuatro arreglos pequeños
- **Recargo de invierno**: 090 y 235 multiplicaban los dos por 1,5 el pasaje de mar. Ahora solo lo hace 090 y 235 avisa. `x6Winter` deja de contar marzo: noviembre a febrero, como 090, 216 y 501.
- **Sonido (407)**: una voz descartada por exceso se marca (`_voz0`) y su `stop()` no hace nada; antes daba un error silencioso cada vez.
- **Medidor de capas** (`codigo_capas_pre.js`, 490): apagado de serie. Se enciende solo en la prueba de rendimiento (marca `nostos-rend`) o con `?capas=1`.
- **Estela `ro_saepta`** (142): vuelven los «combates de gladiadores» y los «esclavos en venta» (Marcial IX 59), con las fuentes de Suetonio. El texto cambiado está sin traducir.

## v504 (24/12) — Manos a la obra: tres trabajos (propuesta 1)
- **502_manos_a_la_obra.js** (`MNO`, `?mno=0` lo apaga). Tres trabajos que se hacen en el propio mundo, no en un panel. Cada uno tiene personaje (`QJ.h.mno`), aviso con baliza la primera vez que se pasa cerca (`mnoHint`), misión en «Con tus manos» (`mno_groma`, `mno_horno`, `mno_carga`; paso `{k:'mno',act}`) y de una a tres estrellas (`state.mno[k].best`). Se pueden repetir. Con otra misión en curso se hacen igual, sin tocarla.
  - **La groma** (Roma, campos al este de Mutina). Cámara detrás de los hilos (`mnoCam`), A/D gira la cruz o hace señas al ayudante (tarda 0,35 s), E confirma, y el viento mueve los hilos a rachas. El último lado, sin medir, dice cuánto se ha fallado (`groEnd`).
  - **La hornada** (Atenas, oeste de Corinto). Leña seca o verde, tiro, mirilla con el color real y tiestos de prueba. Seis vasos con su propia historia (`kilStep`, `kilVase`): bueno, rojizo, gris, pasado o roto. Al final, curva de temperatura.
  - **La carga** (Roma, muelle de Genua). Doce bultos, tres sitios y dos bandas; el barco escora y cabecea de verdad (`crgPhys`). Puntúan escora, asiento, peso abajo y miel entera (`crgScore`).
- El cálculo va aparte de lo que se ve, al principio del archivo, y se puede probar en Node.
- **Robot** (propuesta 10): `mnoBot('groma'|'horno'|'carga')` hace el trabajo con las mismas funciones que quien juega. Informe en 219 (`mnoReport`).
- Límites: pesos, inclinaciones y temperaturas son aproximados; los tres personajes son inventados. Textos sin traducir.

## v503 (24/12) — Viajes calculados (propuesta 5)
- **501_viajes_calculados.js** (`VIA`, `?via=0` lo apaga). El texto de los días iba ligado al destino («de Menfis a Verona, unos cinco días por el Nilo»). Ahora hay una red de calzadas, puertos, puntos de mar y ríos (318 puntos en Roma, 257 en Atenas) y Dijkstra saca días, precio y riesgo de cualquier par: `viaPath`, `viaRoutes`, `viaPick`, `viaText`, `viaShort`.
- **Costes** (`viaCost`): por calzada 41 km al día (el carruaje, unas 27 millas); en Atenas 27–30 (Heródoto V 53, 150 estadios); mar según el rumbo frente a los vientos etesios (contra el viento, casi el doble); en invierno, más lento y más peligroso. El pasaje casi no crece con la distancia (Platón, Gorgias 511d). Los precios son del juego, calibrados con los anteriores.
- **Elegir ruta** (`viaPlan`, paso previo a 498): mapa con las costas de 021 y botones «la más rápida / barata / segura». Si solo hay una ruta y es corta, no pregunta. En el modo historia, en el modo Clase y con el viaje sin preparar tampoco.
- `fareOf0`, `daysOf`, los botones de 016 y el rollo de rutas de 091 usan la red desde donde está el jugador. La pantalla de viaje dibuja la ruta (`viaShow`). El reloj avanza días × 24 × SEASON_DAYS/30 horas (2–48) y se llega entre las 7 y las 20.
- La ruta segura tiene un 60 % de llegar sin incidentes. Informe en 219 (`viaReport`).
- Límites: las costas son esquemáticas y Britania solo está en silueta; los tramos son rectos entre puntos, así que algunas líneas rozan tierra. Los textos nuevos no están traducidos. `I.days` queda como reserva.

## v502 (23/12) — Una sola voz en pantalla (propuesta 2)

Módulo nuevo `500_una_sola_voz.js` (prefijo `uv`, `?uv=0` lo apaga; Esc → Partida → «Pantalla: una sola voz / todo a la vez», guardado en `state.uv.off`). Es la capa más externa de `toast`, `momento`, `moNext`, `gfSeal`, `showZone`, `msgPush` y `lvlUpNext`: no cambia textos, decide cuándo y dónde salen.

- **Diálogos, menús y viajes** (`ui` fuera de `UV_FREE`): clase `uvTalk`; se ocultan tarjeta, encargos, metas, «Buen día», caduceo, ceremonias, rótulos y el subtítulo del guía (su tiempo se para). Con diálogo o viaje (`uvDlg`), también la barra de objetos. Los avisos que responden a una acción salen arriba a la izquierda.
- **La tarjeta de nivel** salía encima del diálogo: ahora espera a que se cierre.
- **Jugando**, turnos: ciudad, guía, ceremonia y avisos se esperan (`uvBusy`, cola `UV.q`; lo que espera más de 30 s va al caduceo).
- **Clases de aviso** (`uvKind`): `amb` (curiosidad, noticias, amanecer, encargos, tiempo, dignitas…) va al caduceo sin número rojo; `ver` (empieza por «¡», «Nuevo…», «Llegas…») sale en cola; `voz` (compañero) sale como mucho cada 9 s; el resto sigue como antes. Repetidos en 2 min: fuera.
- **Logros** se anunciaban tres veces (aviso, sello y ceremonia): ahora solo ceremonia, y el texto queda en el caduceo. «Mañana: …» ya no sale como «Nueva misión».
- **Inicio**: con el guía no sale la tarjeta del primer cuarto de hora; encargos y metas esperan a que termine, y termina también al llegar el día 3. Luego metas y «Buen día» se ven 8 s cuando cambian (metas, también con los encargos abiertos).
- **Ventanas estrechas** (≤980 px): el glosario se explica al señalar o tocar la palabra; con diálogo se ocultan barra y minimapa. ≤1100 px: menos botones arriba (siguen en el menú).
- Un aviso nuevo que quiera salir solo: etiqueta que empiece por «¡», o añadirla a `UV_VER`; si es ambiental, a `UV_AMB`.
- Pendiente: teclado (mejora 5), sin tocar. Traducciones del rótulo del menú, sin hacer.

## v501 (23/12) · Mejoras 4 y 2 del plan: errores silenciosos apuntados; la memoria no se acumula
- **Mejora 4.** `construir.py` cambia cada `catch(e){}` vacío (2.301) por `catch(e){__nE('NNN',e)}`; `__nE` y `nErrReport` están en `codigo_capas_pre.js`. Apunta módulo, mensaje, veces y dos líneas de pila (tope de 300 fallos distintos); el juego sigue igual. Fuera: 219, 220, 359 y 490 (medición) y 000*, 409 y 410 (código que va a un worker). `?nerr=0` lo apaga. Informe en la prueba de rendimiento y en `errores_silenciosos.txt` de la partida automática (`partida.js`).
  - Probado: Roma, 8 viajes, 1 fallo (407: `stop` de un sonido que no había empezado); Atenas, Egina-Creta-Esparta ida y vuelta, ninguno. 0 errores de página.
- **Mejora 2 (liberar memoria al salir): medida y descartada.** Los destinos no se construyen al llegar sino en la carga, y la memoria no crece al viajar: tras 8 destinos y vuelta a Roma, las formas bajan (3.476 → 1.427; segunda pasada 3.477 → 2.049), los objetos de la escena de unos 137.000 a 16.000 (la fusión lejana los sustituye) y el montón sigue en 69 MB. Los sombreadores suben de 71 a 134 (caché, no fuga).

## v500 (23/12) · La cámara ya no gira sola al cerrar una estela
- Causa: el giro de borde (043: con el cursor a menos del 5 % del borde, la cámara gira). Si el ratón se había quedado junto al borde mientras se leía una ventana, al cerrarla la cámara empezaba a girar (unos 20° por segundo).
- Arreglo (042 y 043): `EDGE.ok` se desarma siempre que `ui!=='play'` y solo se rearma cuando el ratón pasa por la zona central (12-88 % del ancho) jugando.
- Prueba sin pantalla (ratón en x=0): antes, tras cerrar dos estelas, la cámara giraba 1,9 rad en 6 s; ahora no se mueve. El giro de borde sigue funcionando después de pasar por el centro (0,33 rad en 1,5 s).

## v499 (23/12) · Mutina: lindes de las centurias y ovejas comprobadas
- 499: las centurias se ven ahora como caminos de tierra (`mlim`, 2,6 m) cada 71 m, los cardines y decumanos, fuera de la ciudad, los ríos (18 m) y la Vía Emilia: 295 tramos. El tinte del suelo (`mutCol`) no se notaba bajo la hierba y se queda.
- Ovejas: las 12 se ven en los pastos del norte (comprobado en captura). Los grupos no aparecen sueltos en `scene.children` después de construir (los fusiona la carga), pero se dibujan.

## v498 (23/12) · Mutina (Aemilia) en el año 80 (499)
- Nuevo módulo `499_mutina_80.js` (`?mut80=0` lo apaga; prefijo `mut`). Aemilia es región principal: en 028 el bloque queda tras `if(MUT80.on) mut80(...) else {...}`; `MF.aemilia` (317) queda vacío (se pierde `emi_centuria`, repetida con `centuriacion`).
  - `mutPre` (en `defineRomaDests`) quita el allanamiento viejo de `I.town`, pone el nuevo y el tinte `mutCol` (centurias de 71 m con lindes claras; barro gris de las salsas). El tinte casi no se nota bajo la hierba.
  - Relieve: llanura; la ciudad en un rellano a 5 m; colinas de los Apeninos al sur (+55 m).
  - Salidas por `edgeSlots('aemilia')` con caminos `mutRoute` (por la Vía Emilia y sus puentes hasta pasar el río del lado que toca); `SQ_PATH_FIX` los usa para el arriero.
  - La llegada pasa a la puerta de poniente (`I.arrive` −124,−12): la genérica caía junto al río.
- Contenido: el Gabelo (Secchia) y el Escultena (Panaro) con `addRiver` (los puntos van de norte a sur y se invierten: el río corre al Po); la Vía Emilia de punta a punta con dos puentes (`ascBridge`); muralla de ladrillo con torres y cuatro puertas; foro con templo y basílica; 100 casas; miliario; 14 tumbas en la vía (recintos con altar, estelas, sarcófagos); alfar con tres hornos, cobertizo y pilas de vasijas; granja con palomar; pastos con 12 ovejas (`sheep`) y choza; encinar con cerdos (cajas); 9 conos de barro (salsas); árboles en las lindes.
- 13 estelas: se conservan `via_emilia` (la usa la esfera de Faetón), `centuriacion`, `guerra_mutina` y `lana_mutina` (ahora con Columela VII 2, 3). Nuevas: `mut_fundacion` (Livio XXXIX 55), `mut_rios` (Plinio III 118), `mut_palomas` (Plinio X 110; Frontino, en futuro), `mut_alfar` (Plinio XXXV 161), `mut_cerdos` (Polibio II 15, Estrabón V 1, 12), `mut_salsas` (Plinio II 240), `mut_montes` (Plinio II 199), `mut_tumbas` (XII Tablas X 1), `mut_ciudades` (Plinio III 115-116).
- Personajes: Primigenia, alfarera; Ursulo, pastor; Gavio, porquero; Antistia, la del palomar. El agrimensor Lucio Nonio (022) sigue en `NPC_POS.agrimensor`. Informe: `mut80Report` (219).
- Prueba sin pantalla: 100 casas, 13 estelas, 4/4 personajes, 12 ovejas, los dos ríos completos (7 puntos), 23 mallas, 0 errores.

## v497 (23/12) · Sirmio unido a la orilla
- 488: la espina de la península de Sirmio (`vroShape`) empieza ahora en la orilla sur del lago Benaco (`VRO_LAKE[1]-VRO_LAKE[3]*1.3`) y no en la villa, que quedaba aislada en el agua. La estela `ven_sirmio` pasa de `sirmio+22,-26` (en el lago, a −7 m) a `sirmio+8,-18`, junto a la villa. Comprobado: estela a 3,8 m, esclavo de `pil_sirmio` a 3,6 m, espina en tierra hasta la orilla (14 → 4 m), la estela se enfoca y se puede caminar; 0 errores.

## v496 (23/12) · Partida automática larga sobre lo nuevo y foco del compañero
- Partida automática de 23 min (modo Roma, semilla 4950, `playtests/2026-12-23_075453/`, no se sube): 199 acciones, 16 viajes preparados, 18 conversaciones con el compañero, 0 errores de JS. `partida.js` aprende acciones nuevas: `piloto` (habla con los personajes de `PIL_P`), `companero` (oferta, hablar, repaso), `registro` (CSV), «🎒 Llevar a casa» en `estela`, viajes con la ventana de preparar, comparación escrita en `mapa_saber`; `clearUI` cierra ventanas pendientes (Esc) antes de cada acción.
- Corregido (497): el compañero robaba el foco a estelas y personajes al ir pegado al jugador (E abría su conversación delante de la estela; 5 anomalías). Ahora lo que se mira gana; el compañero solo si no hay otra cosa o está más cerca y más centrado.
- Corregido en v497: la estela de Sirmio (488, `C.sirmio+22,-26`) y el esclavo de `pil_sirmio` están dentro del lago Benaco, a −7 m; la península no llega a la orilla y el jugador queda atascado.

## v495 (23/12) · Viajes con decisiones (498): medida 8 del informe (la última)
- `498_viajes_con_decisiones.js` (VJD, prefijo `vjd`, `?vjd=0`). Envoltura de `sail`: si se llama desde un diálogo (`ui==='dialog'`, es decir, el jugador elige destino en el puerto o con el arriero) y no es modo historia, antes de salir pregunta (`vjdPlan`): cuándo salir (ya / esperar medio día), qué llevar (provisiones 1, regalo 2, carta de recomendación si hay anfitrión en `state.fx.tes`), con quién (solo / nave mercante o caravana, +2 h). «Viajar sin preparar» siempre disponible; Esc → Partida → «Preparar los viajes: sí/no» (`gmDo('vjd')`, `state.vjd.off`).
- Al llegar, un incidente (`VJD_EV`: mar = temporal, nave sospechosa, calma chicha; tierra = río crecido, hombres en el paso, posada). Si la preparación lo resuelve (`pre`), se cuenta así (+1 lo) y sale con el 60 % de probabilidad; si no, dos opciones con su coste y una nota de qué lo habría evitado (`vjdWhy`). El regalo da +1 so al llegar. `j6Fire` (332) se calla 60 s tras un viaje preparado.
- Registro: `viaje_plan`, `viaje_incidente`. Probado: plan completo Roma → Segesta (espera, provisiones, caravana; 20 → 13 sestercios), incidente «El río ha crecido» resuelto por la espera; viaje sin preparar a Umbría; 0 errores.

## v494 (23/12) · El compañero de viaje (497): medida 7 del informe
- `497_companero_de_viaje.js` (CPN, prefijo `cpn`, `?cpn=0`; no actúa en el modo historia). Dos candidatos por modo (`CPN_P`): Roma, Eutiques (liberto copista; arte, gobierno, muerte) y Prisca (hija de comerciante de Ostia; trabajo, vida, obras); Atenas, Dión (meteco, alumno de sofista) y Nicarete (hija de alfarero del Cerámico). Inventados.
- Oferta al leer 3 estelas o 1 lección (`cpnOffer`); Esc → Partida → «Compañero de viaje» para cambiar o despedirlo (`gmDo('cpn')`). `state.cpn`.
- Cuerpo con `makePerson`, sigue al jugador también en los destinos (`cpnMove`, se teletransporta si se aleja más de 40 m; «Espérame aquí»). Para hablar con E: envolturas de `findFocus` (mismo criterio que el juego: 3,2 m, dot ≥ 0,35) e `interact`.
- Avisos de estelas sin leer de sus temas a menos de 28 m (`cpnHint`, cada 90 s como mínimo, con dirección y distancia).
- Repaso espaciado (`cpnAsk`): cada estela leída entra en `z.box` (Leitner: acierto → 3·3ⁿ min de juego; fallo → 2,5 min); cada 6 min de juego avisa de que quiere preguntar; opciones = frase inicial de la estela y dos de otras de la misma ciudad. «No me hagas preguntas» lo apaga.
- Reacciones a misiones terminadas y a la primera conversación con decisiones; reflexión propia al leer 8 estelas de sus temas; línea en el epílogo del regreso (`fxEpi`). Registro: `companero`, `repaso`, `habla_companero`.
- Probado: oferta, elección, seguimiento (1,8 m tras andar), aviso, E para hablar, repaso con respuesta y epílogo; 0 errores.

## v493 (22/12) · Dos fallos hallados por la partida automática
- Tarjeta de nivel (076): ahora es modal para el teclado (escucha en captura en `window`): Enter, Espacio, E o Esc la cierran; las demás teclas no pasan. Antes, con la tarjeta encima de una ventana (p. ej. un incidente al llegar de viaje), los números elegían opciones de la ventana tapada.
- E con el menú de Esc abierto (042): la E solo interactúa con `ui==='play'` (o en barca). Antes abría lo último que estuvo en el foco detrás del menú.
- Probado con las mismas reproducciones: el 2 no elige con la tarjeta y sí sin ella; E no hace nada con el menú y abre la estela al cerrarlo; 0 errores.
- Herramienta nueva: `herramientas/qa_visual/partida.js` (ver LEEME): partidas automáticas con capturas, registro, semilla, acciones repetibles y anomalías en `playtests/` (fuera de git).

## v492 (22/12) · El mapa del saber (495): medida 6 del informe
- `495_mapa_del_saber.js` (MSB, `?msb=0`). 8 temas (`MSB_T`: gob, dio, tra, vid, gue, art, obr, mue) con expresiones regulares sobre nombre (×2) y texto; cada estela recibe 1 o 2 temas (`msbTags`, en caché). Sin tema: 25 de 951 estelas con texto.
- Ventana SVG (`msbOpen(tema)`): temas en círculo, estelas como puntos coloreados por destino (`islandOf`), las de dos temas quedan entre ambos (puentes). Tema con estelas de ≥2 destinos = conexión (borde dorado).
- Al pulsar un tema (`msbSide`): estelas agrupadas por destino (frase inicial vía `tcSplit`), pregunta para comparar y cuadro de texto (`state.msb.notes`, +1 kl la primera vez). Temas vacíos: pista de dónde buscar.
- Conexiones nuevas al leer (`msbCheck` en readSign): aviso, `nlog('conexion')`, +1 kl con 2, 4 y 8 ciudades. Acceso: Esc → Partida → «Mapa del saber» (`gmDo('saber')`), botón en el códice, línea en «Tu viaje».
- Probado: 88 estelas, 8/8 temas, comparación guardada y en el registro; 0 errores.

## v491 (22/12) · El nóstos como hilo (494): medida 1 del informe
- `494_hilo_del_nostos.js` (HN, `?hn=0`; no actúa en el modo historia). Se apoya en lo que ya había (053 `fxNostos`/`fxEpi` con el paisano, 134 «Tu viaje»), sin duplicarlo.
- Los encargos de casa (`HN_ASK`): madre (cómo se vive), vecino artesano (oficios), anciano (quién manda), sacerdotisa (dioses), hermano (historias). En cada estela, botón «🎒 Llevar a casa» (`hnButton`, envoltura de readSign): el jugador elige a qué encargo responde; 2 por encargo, 10 en total (`state.hn.bag`), se puede cambiar o sacar.
- Presentación al leer 2 estelas; cartas de casa (`hnLetter`): 3 lecciones (madre), 4 recuerdos (anciano), 8 lecciones (hermano) y la de encargos cumplidos. Se muestran solo cuando no hay otra ventana abierta (cola `z.pend`), con reloj real.
- El epílogo de «volver» (`fxEpi`) cuenta qué le contaste a cada uno; con los 10 recuerdos también se abre el regreso (`fxNostosOk`). «Tu viaje» (Tab) muestra los encargos. Registro: `nlog('recuerdo')`, `nlog('carta')`.
- Probado: botón y selección, presentación, 4 cartas, epílogo y «Tu viaje»; 0 errores.

## v490 (22/12) · Piloto del norte de Italia (493): medidas 2, 3, 4 y 10 del informe
- `493_piloto_norte.js` (PIL, `?pil=0`). Gestos propios (misiones del motor 303, categoría «Norte de Italia: gestos»): `pil_mojones` (Genua, recorrer 3 mojones y ordenar el límite, CIL I² 584 simplificado), `pil_ambar` (Aquilea, pruebas de Plinio XXXVII y origen báltico), `pil_fuente` (Comum, fuente de Plinio II 232: contar y observar), `pil_sirmio` (Sirmio, ordenar Catulo 31, traducción libre: un nóstos), `pil_oro` (Augusta Pretoria, lavado de oro, Plinio XXXIII 74-77, Estrabón IV 6,7).
- Pensar como historiador: `pil_pleito` (Genua): tres testimonios (valle, puerto, bronce: 400 victoriatos al año y presos liberados) y tres preguntas (qué se decidió, qué fuente es fiable, qué no dice el bronce).
- Conversaciones con decisiones (motor `decRun`, `state.dec`): opciones 📜 solo si se ha leído la estela (`state.places`), aviso de qué leer si faltan, consecuencias y memoria al volver: Plauco (Genua, lig_genua/lgu_miel), mercader de ámbar (Aquilea, Faetón frente a Plinio), labrador y el agua del oro (Augusta Pretoria, turnos de riego).
- 9 personajes nuevos (`QJ.h.pil`, hjPerson junto a las estelas) que empiezan misiones o conversaciones.
- Registro para el docente: `nlog(tipo, detalle)` en `state.nlog` (máx. 600): estelas, «leer más», misiones empezadas/terminadas, fallos, decisiones. Esc → Partida → «Registro de la partida» descarga un CSV anónimo.
- Probado: 9/9 personajes, conversación con 📜 y memoria, misión de historiador hasta las preguntas con las notas, CSV; 0 errores.

## v489 (22/12) · Textos en capas (492), medida 9 del informe
- `492_textos_en_capas.js` (TC, `?tc=0`): al leer una estela de más de 220 caracteres sin formato dentro, primero sale la frase de entrada; «Leer más ▾» (o la tecla +) abre el resto y, al final, la fuente (PSRC: autores antiguos · obras modernas). Corte de frase con abreviaturas, iniciales y «a.C./d.C.» cuidados: de 915 estelas largas, 892 quedan en capas.
- La voz lee lo que está a la vista (innerText); con lectura automática, al abrir «Leer más» lee el resto. Cuenta en `state.tc` {shown, more}. Ajustes → «Estelas: primero lo esencial / texto completo» (localStorage `nostos-tc`).
- Corregida la estela `ro_saepta` (142): «combates de gladiadores» → «espectáculos», y Marcial en futuro («se burlará»).
- Probado: estela en capas, «leer más», fuente, 0 errores.

## v488 (22/12) · Interfaz que se descubre (491), medida 5 del informe «de bien a excelente»
- `491_interfaz_que_se_descubre.js` (IFD, `?ifd=0`): en partida nueva solo se ven el menú, el plano, el sonido, los controles, la brújula, el minimapa y la tarjeta del primer cuarto de hora. El resto aparece la primera vez que hace falta, con brillo y un aviso «Nuevo en la pantalla» (uno cada 5 s): diario y biblioteca (primera lección o lugar), misiones, encargos y metas (primera conversación), vista y hora (4 min), barra de objetos (2 min o tecla 1-9), antorcha (noche o F), moneda (primer cambio), época (fin del cuarto de hora).
- Se oculta con la clase `.ifdHide` (display:none!important), sin tocar la lógica de cada panel. Encargos y metas se atenúan tras 45 s sin cambios.
- Partidas ya jugadas (cuarto de hora terminado y sin marca `state.ifd.fresh`), Modo Clase y modo historia: todo a la vista. Ajustes → «Interfaz: se descubre al jugar / completa» (`state.ifd.all`).
- Probado: partida nueva 0/11 → tras hablar y una lección 9/11; el ajuste lo muestra todo; 0 errores.

## v487 (22/12) · Mejora 1 del plan: capas medidas y vuelta de memoria (490)
- `fuente/codigo_capas_pre.js` (lo pone construir.py delante de todo) + una llamada `__capa('NNN', __capaG)` tras cada módulo; `__capaG` es una puerta que 000_inicio abre dentro de la función que envuelve todo el juego (desde fuera no se ve nada). Si un módulo amplió una de las 18 funciones de `CAPA.keys` (uxTick, sqMount, terrainH, buildIslandMesh…), su capa se envuelve con un medidor: cuenta llamadas y mide el tiempo propio en 1 de cada 16 llamadas (elegida en la de fuera). `?capas=0` lo apaga.
- `490_capas_medidas.js`: durante la prueba (dsgStart…dsgStop) las capas apuntan aparte; informe «Capas medidas» (ms por imagen y ms en carga por función y las 25 capas más caras de cada fase) y «Memoria al visitar destinos» (5 destinos seguidos y vuelta: formas, texturas, sombreadores, memoria del código, objetos de la escena). También va en los datos JSON.
- Probado: 18 funciones, 276 capas, 0 errores. Primer hallazgo: terrainH/sqMount se llaman también en cada fotograma de juego, atravesando ~30 capas por consulta.
- El medidor añade un coste pequeño (una llamada más por capa); cuando tengamos los datos se puede dejar apagado por defecto.

## v486 (22/12) · Genua en el año 80 (489)
- `489_genua_80.js` (LGU80, `?lgu80=0`): región principal; guarda en 028. Bahía honda con muelle de piedra, espigón, dos barcos y gabarras; barrio bajo junto al puerto con foro y copia en bronce de la sentencia del Polcevera; poblado de la colina (Castello) con muralla de piedra seca y templo; mercado: troncos, pieles, miel, ánforas, corral de ganado; astillero con casco en grada; ríos Polcevera y Bisagno con puentes; aldea ligur de cabañas redondas entre bancales; colmenas; leñadores con tobogán de troncos; mojones simbólicos; primer miliario de la Vía Postumia; robles por los montes. MF.liguria vaciado.
- 11 estelas (se conservan genua, ligures, via_aurelia, tabla_polcevera, lig_genua); personajes Cauno (leñador), Licinia (aceite), Vibenia (miel), Fausto (carpintero de ribera); Veturia junto al muelle.
- Prueba: 30 casas · 11 estelas · 4/4 · 24 mallas · 0 errores.

## v485 (22/12) · Verona en el año 80 (488)
- Nuevo módulo `488_verona_80.js` (`?vro80=0` lo apaga; prefijo `vro`). Venetia es una región principal: en 028 el bloque queda tras `if(VRO80.on) vro80(...) else {...}`.
  - `vroPre`, enganchado a `defineRomaDests`: quita los allanamientos `thea`, `town` y `arena` y el monte del teatro viejo, pone el lago Benaco (`I.lake` −430,345) y redefine `I.town`, `I.thea`, `I.arena` y `I.tint`.
  - `MF.venetia` (317) queda vacío.
- El Atesis es un río de verdad (`addRiver`, 30 m) en meandro por el norte y el este. Antes era una cinta dibujada.
- Relieve: la ciudad llana a 20 m; la colina del teatro con un rellano; montes al norte; el llano de la arena; la cantera; la península de Sirmio dentro del lago.
- Contenido:
  - la muralla con torres redondas de ladrillo;
  - la Puerta Iovia y la de los Leones: fachada blanca con dos arcos y dos pisos de ventanas, y torres;
  - el foro con el Capitolio; unas 120 casas;
  - el arco de los Gavios;
  - la arena (`amphi`, teñida hacia el rosa clonando su material: queda solo algo más cálida);
  - el puente de piedra al teatro y el de la Postumia (`ascBridge`);
  - el teatro en la ladera con terrazas, templete y cipreses;
  - la cantera de piedra rosada con grúa y carro;
  - viñas del vino rético;
  - caballos vénetos en un cercado;
  - Sirmio con su villa;
  - árboles sueltos.
  - `romaArrive`, `NPC_POS.valeria` y `romaVillagers` se llaman desde `vro80`.
- 13 estelas. Se conservan `aquileia_patavium` (la esfera de Antenor la usa), `vénetos`, `arena_verona` (sin gladiadores) y `catulo`. Son nuevas `ven_atesis`, `ven_puerta`, `ven_gavi`, `ven_teatro`, `ven_foro`, `ven_sirmio`, `ven_vino`, `ven_cantera` y `ven_69` (Tácito, en futuro).
- Se quitó la cita de Quintiliano (escribe después del 80). En `catulo`, lo de César pasa a «Suetonio contará».
- Personajes nuevos: Nevio, el cantero; Enetia, la criadora de caballos; Firmo, el viñador; y Atesio, el almadiero. Sigue Valeria de 028. Informe: `vro80Report` (219).
- Prueba sin pantalla (`run2.sh`, 800 s): 121 casas, 13 estelas, 4/4 personajes, 21 mallas, 0 errores.

## v484 (22/12) · Comum y el lago Lario en el año 80 (487)
- Nuevo módulo `487_comum_80.js` (`?cmm80=0` lo apaga; prefijo `cmm`). Transpadana es una región principal (027/028), así que se sigue el patrón de Tarquinia (479).
  - En 028, el bloque de Transpadana queda tras `if(CMM80.on) cmm80(...) else {...}`.
  - `cmmPre`, enganchado a `defineRomaDests`: quita los allanamientos `I.villa` y `I.town`, rehace `I.lake` (40,−200, radios 150×330), define `I.town` (60,280) y `I.tint`, y añade `GR_URB`.
  - `MF.transpadana` (317) queda vacío.
- Relieve (`cmmShape`, sin tocar el lago):
  - montañas a pico a los dos lados del lago;
  - la ciudad llana a 14 m;
  - la roca de «Tragedia» a 46 m, y rellanos a ras del agua para «Comedia» y la fuente.
- Contenido:
  - la muralla con torres y 4 puertas;
  - el foro con templo, y unas 55 casas;
  - la herrería con horno, yunque y pila de temple;
  - el puerto: muelle, espigón, 4 barcas, 2 almacenes y ánforas;
  - redes a secar y una barca varada;
  - las villas «Tragedia» y «Comedia» (`cmmVilla`), con terraza y embarcadero en la segunda;
  - la fuente intermitente en una gruta;
  - 3 barcas en el lago;
  - las tumbas de la vía de Mediolanum;
  - unos 90 castaños.
  - `romaArrive`, `NPC_POS.hermes_liberto` y `romaVillagers` se llaman desde `cmm80`.
- 12 estelas. Se conservan `comum`, `plinio_viejo`, `plinio_joven`, `transpadanos` y `tra_villas` (en futuro). Son nuevas `cmm_fuente`, `cmm_hierro`, `cmm_lago`, `cmm_puerto`, `cmm_catulo`, `cmm_escuela` y `cmm_tumbas`.
- Personajes nuevos: Novelio, el herrero; Tertula, la barquera; Ático, el pescador; y Cálidas, el administrador de la villa. Informe: `cmm80Report` (219).
- Prueba sin pantalla: 55 casas, 12 estelas, 4/4 personajes, 23 mallas, 0 errores.
  - Las pruebas con fotos se cortaban a los 300 s: el arranque ya tarda más. Se usó una copia de `run.sh` con 800 s (`run2.sh` en el borrador).
  - El lago se ve como una ensenada ovalada: la parte norte queda fuera del mapa.

## v483 (22/12) · Augusta Praetoria en el año 80 (486)
- Nuevo módulo `486_augusta_praetoria_80.js` (`?apr80=0` lo apaga; prefijo `apr`). El destino es `alpes`, una ciudad sencilla de 109.
  - Se quitan las 26 casas, las manchas de monte, el `tint` propio y el «extra» (un arco de cajas y una placa). El extra nuevo llama a `apr80`.
  - `MF.alpes` (317) queda vacío: tenía una muralla, un teatro y la Puerta Pretoria con `rArch`.
- Relieve (`aprShape`):
  - montañas altas al norte (hasta +150 m), con roca y nieve por altura en `aprCol`, y más bajas al sur;
  - la ciudad llana a 18 m;
  - la garganta del puente-acueducto y el rellano de la quesería.
- Ríos: el Duria `APR_DUR` (26 m) y el torrente `APR_BUT` (12 m).
- Contenido:
  - la muralla con torres y la Puerta Pretoria doble (dos `arch` de tres vanos con patio y torres);
  - el foro en terraza con criptopórtico y dos templos gemelos, y la plaza con pórticos;
  - el teatro con fachada de 22 m y cuatro pisos de ventanas;
  - unas 240 casas;
  - el arco de Augusto y el puente sobre el torrente;
  - la posada con mulas;
  - la vía cortada en la roca con arco tallado y miliario (Donnas);
  - el puente-acueducto de un arco sobre la garganta (Pont d'Ael);
  - los lavaderos de oro;
  - la quesería con vacas;
  - abetos en las laderas.
- 12 estelas. Se conservan `salasos` (suavizada: sin la cifra de vendidos), `alp_aosta`, `alpis_graia` y `arco_augusto`. Son nuevas `apr_puerta`, `apr_foro`, `apr_teatro`, `apr_aludes`, `apr_via`, `apr_puente`, `apr_oro` y `apr_queso`.
- Personajes nuevos: Valeria, la posadera nieta de un colono; Atrecto, el quesero ceutrón; Tasgecio, el lavador de oro; y Severo, el cantero. Sigue el `mulio` de 109. Informe: `apr80Report` (219).
- Prueba sin pantalla: unas 240 casas, 12 estelas, 4/4 personajes, 21 mallas, 0 errores. Se vieron la Puerta Pretoria y el puente-acueducto. La prueba visual se colgó dos veces tras la segunda foto (con lluvia); sin fotos, terminó bien.

## v482 (22/12) · Mediolanum en el año 80 (485)
- Nuevo módulo `485_mediolanum_80.js` (`?mdn80=0` lo apaga; prefijo `mdn`). Mediolanum es una ciudad sencilla de 109.
  - Se quitan las 44 casas, el templo genérico, el `site` y el «extra» (un foro con `forumR` y un teatro). El extra nuevo llama a `mdn80`.
  - `MF.mediolanum` (315) queda vacío: tenía una muralla, otro foro y otro teatro.
- Relieve (`mdnShape`): la ciudad llana a 12 m y los montículos de dentro rebajados a llanura. Color: `mdnCol` (tierra en la ciudad, campos). Un arroyo `MDN_SEV` al este.
- Contenido:
  - la muralla con 4 puertas, torres de ladrillo y un foso con agua;
  - la cuadrícula de calles y unas 240 casas;
  - el foro con pórticos, templo y estatua; la basílica; el teatro;
  - la escuela del gramático bajo un pórtico;
  - el taller de lana con tinas de tinte, telares y mantas a secar;
  - el puente camino de Placentia y la posada de la vía (`natInn`);
  - las tumbas de la vía del norte;
  - el santuario de las Matronas, con tres diosas sentadas y un bosquecillo;
  - campos de trigo y mijo con zanjas;
  - un robledal con cerdos.
- 13 estelas. Se conservan `mediolanum_celtas`, `med_ciudad` y `virgilio_milan` (con textos nuevos). Son nuevas `mdn_escuela`, `mdn_lana`, `mdn_posada`, `mdn_foro`, `mdn_teatro`, `mdn_matronas`, `mdn_tumbas`, `mdn_campos`, `mdn_robles` y `mdn_oton` (Tácito, en futuro).
- Personajes nuevos: Brigantia, la tintorera; Sextio, el posadero; Lucio, el alumno; y Matrona, la campesina devota. Sigue el `grammaticus` de 109. Informe: `mdn80Report` (219).
- Prueba sin pantalla: unas 240 casas, 13 estelas, 4/4 personajes, 26 mallas, 0 errores. Después de las fotos, el foso se subió a ras del suelo porque quedaba tapado.

## v481 (22/12) · Aquilea en el año 80 (484)
- Nuevo módulo `484_aquileia_80.js` (`?aqu80=0` lo apaga). El prefijo es `aqu`, porque `AQ` ya lo usa 189. Aquilea es una ciudad sencilla de 109.
  - Se quitan las 46 casas, el templo genérico, el `site`, las manchas de monte y el «extra» (el río, cinco muelles sueltos y un foro con `forumR`). El extra nuevo llama a `aqu80`.
  - `MF.aquileia` (315) queda vacío: tenía otro río, doce muelles, una muralla, otro foro y una basílica.
- Relieve (`aquShape`): la ciudad llana a 6,5 m, la orilla del puerto llana, las rocas calizas del Timavo con un rellano para las fuentes, y el monte de Pucino. Color: `aquCol` en `I.tint` y en `buildIslandMesh`. `GR_URB` en la ciudad y en el puerto.
- Ríos: el Natisón `AQU_NAT` (18 m) y el Timavo `AQU_TIMRIV` (12 m).
- Contenido:
  - la muralla con 4 puertas y la cuadrícula de calles;
  - el foro enlosado con pórticos, templo y estatua; la basílica (`rBasil`); la curia; el teatro (`rTheatre`);
  - unas 290 casas: domus o insulae por manzanas;
  - el taller de ámbar, el taller de vidrio con su horno, el mercado del hierro de Nórico con una balanza;
  - el puerto: un muelle de piedra de 290 m con bolardos, argollas y escaleras, 7 almacenes (`ostCourt`), una grúa, 5 barcazas y ánforas;
  - 3 carros con toneles y bueyes;
  - el puente (`ascBridge`) camino de Emona;
  - las tumbas de la vía de poniente y el mausoleo en torre;
  - los campos en centurias;
  - las 5 bocas del Timavo con sus pozas, el santuario de Diomedes y su bosque;
  - las terrazas de viña de Pucino.
- 14 estelas. Se conservan `aquilea_colonia`, `ambar` y `aqu_puerto` (con textos nuevos). Son nuevas `aqu_toneles`, `aqu_vidrio`, `aqu_hierro`, `aqu_foro`, `aqu_mosaicos`, `aqu_teatro`, `aqu_tumbas`, `aqu_centurias`, `aqu_timavo`, `aqu_pucino` y `aqu_augusto` (Suetonio, en futuro).
- Personajes nuevos: Ennión, el vidriero; Vibia, la patrona de barcaza; Voccio, el mercader nórico; y Ostila, la guardiana del Timavo. Sigue la `sucinarius` de 109. Informe: `aqu80Report` (219).
- Prueba sin pantalla: unas 290 casas, 14 estelas, 4/4 personajes, 28 mallas, 0 errores. Después de la última foto, el muelle se pegó a la orilla y se levantó un poco.

## v480 (22/12) · Rávena en el año 80 (483)
- Nuevo módulo `483_ravenna_80.js` (`?rv80=0` lo apaga). Rávena es una ciudad sencilla de 109 (`SIMPLE_RO.ravenna`).
  - Se quitan las 30 casas genéricas (`houses=-1`), el lago y el «extra». El extra nuevo llama a `r3Sea` (el puerto de viaje) y después a `rv80`.
  - `MF.ravenna` (315) queda vacío: tenía escolleras, barcos, una torre y un cuartel.
- Relieve (`rvShape`): la isla de la ciudad, algo más alta; la laguna del norte `RV_LAG`; la dársena de Classe `RV_BAS` con el canal de salida `RV_CH`; la costa `rvCoast` con dunas y playa. Color: `rvCol` en `I.tint` y en `buildIslandMesh`. `GR_URB` dentro de la muralla.
- Agua (`addRiver`): la Fosa Augusta `RV_FOSSA`, que va del Po al este de la ciudad y a la dársena, y dos canales en la ciudad `RV_CAN`.
- Contenido:
  - la muralla con 4 puertas;
  - la Porta Aurea de Claudio (año 43): mármol, dos arcos, dos torres;
  - 6 puentes de tablas;
  - el foro con templo, pórticos de madera y cisterna con brocal y polea;
  - la barca del aguador;
  - 82 casas de madera (`rvHouse`), con tejado a dos aguas, sobre pilotes si tocan el agua. Al principio las mitades del tejado se abrían en V; el signo de `rx` estaba al revés y se corrigió también en las atarazanas;
  - la posada;
  - el depósito de alerce con una balsa de troncos;
  - en Classe: 6 atarazanas (una con un casco a medio hacer), 4 barcos (`makeShip`), el muelle, la cordelería, las escolleras, el faro y el cuartel (`rCastra`);
  - las tumbas de los marineros, con barcos grabados;
  - los huertos de espárragos;
  - el pinar de las dunas;
  - cañas y barcas en la laguna.
- 15 estelas. Se conservan `ravenna_agua`, `ravenna_flota` y `rav_classe` (con textos nuevos). Son nuevas `rav_porta`, `rav_foro`, `rav_cisterna`, `rav_atarazanas`, `rav_marineros`, `rav_tumbas`, `rav_faro`, `rav_fossa`, `rav_alerce`, `rav_esparragos`, `rav_vespasiano` y `rav_vides`. Marcial, Tácito y el acueducto de Trajano van en futuro.
- Personajes nuevos: Dasio, el carpintero de ribera; Batón, el marinero; Félix, el aguador; y Prima, la hortelana. Sigue el `classiarius` de 109. Informe: `rv80Report` (219).
- Prueba sin pantalla: 82 casas, 4 barcos, 15 estelas, 4/4 personajes, 25 mallas, 0 errores.

## v479 (22/12) · El delta del Po en el año 80 (482)
- Nuevo módulo `482_padus_80.js` (`?po80=0` lo apaga). Es un destino de naturaleza (093).
  - Se conservan el bosque (123), la fauna (124), los oficios (132), el pescador de 093 y las Helíades (que pasan a los chopos).
  - El «extra» de 093, que hacía un río de lado a lado, un brazo, chopos y cañas, se sustituye entero por `po80`.
  - `MF.padus` (316) queda vacío: sus tres ríos, estanques y ruinas se pisaban con los de 093.
  - `SIMPLE_RO.padus`: sin estelas, 9 casas en Spina, sin manchas de monte.
- Relieve (`poShape`): llanura a unos 2,4 m, un cordón de arena (Spina y su necrópolis), dos lagunas `PO_LAG` y la costa `poCoast` al este, con dunas, playa y mar. En el borde este no se mezcla con el monte del borde.
- Ríos con `addRiver`:
  - `PO_MAIN` (40 m), el brazo principal;
  - `PO_SPI` (22 m), el brazo de Spina;
  - `PO_FOSSA` (10 m), la Fosa Augusta hacia Rávena.
- Color: `poCol` en `I.tint` y en `buildIslandMesh`. Arena en la costa, barro en la orilla de las lagunas.
- Contenido:
  - el canal con estacas y tablones en las orillas;
  - la cabecera del canal: embarcadero, dos barcazas, ánforas y fardos; la posada (`natInn`) con 5 cubas grandes y un carro con un tonel;
  - la barcaza a la sirga, con dos mulas y la cuerda;
  - la barca de paso del río grande, con la cuerda tendida y los embarcaderos;
  - el pez enorme sacado con bueyes;
  - 6 chozas sobre pilotes con pasarelas, barcas, redes, cercados de cañas en V con nasas, y cañas en las orillas;
  - el embarcadero de Spina y 12 túmulos;
  - 22 chopos;
  - unos 230 pinos en las dunas;
  - viñas subidas a olmos, con zanjas;
  - cerdos bajo los robles.
- 14 estelas. Se conservan `faeton` y `pad_spina` (con textos nuevos). Son nuevas `po_rey`, `po_bocas`, `po_fossa`, `po_sirga`, `po_cubas`, `po_pez`, `po_lagunas`, `po_ambar`, `po_barca`, `po_cerdos`, `po_vides` y `po_pinar`.
- Personajes nuevos: Marco, el sirguero; Tercia, la pescadora de anguilas; Nicón, el campesino de Spina con el trozo de vaso; y Secunda, la buhonera de ámbar. Informe: `po80Report` (219).
- Prueba sin pantalla: 6 chozas, 14 estelas, 4/4 personajes, 21 mallas, 0 errores.

## v478 (22/12) · Las canteras de Luna en el año 80 (481)
- Nuevo módulo `481_lunae_80.js` (`?lu80=0` lo apaga). Es un destino de naturaleza (093).
  - Se conservan el bosque (123), la fauna (124), los oficios (132), el cantero de 093 y la oréade (que pasa junto a la cantera grande).
  - El «extra» de 093 se envuelve: se callan los bloques sueltos (`natBlocks`), se reserva sitio y se construye `lu80`.
  - `MF.lunae` (317) queda vacío. Su estela `lun_marmol` hablaba de la columna de Trajano en presente: se rehace en futuro («dentro de unos treinta años»).
- Relieve (`luShape`, envolviendo `sqMount`):
  - `luRidge`: una sierra empinada al norte (hasta unos 190 m, con crestas);
  - el suelo de las tres canteras `LU_Q`, cortado en la ladera;
  - el patio llano del taller.
- Color: `I.tint` (el suelo cercano) y `buildIslandMesh` (el lejano). Las escombreras (`luDebris`) son blancas y lo alto del monte, gris claro. `GR_URB` en las canteras y el patio.
- `isFree` se envuelve con `luBusy`, para que no salgan rocas ni árboles en la rampa, en las canteras ni en el patio. Las colisiones no lo cubrían: `isFree` mira las colisiones, no las huellas.
- Contenido:
  - las canteras: frentes en bancadas con las rayas del pico, bloques a medio sacar con su canal y su fila de cuñas, bloques sueltos, lascas, herramientas y la escombrera ladera abajo;
  - la rampa de traviesas, con postes y un trineo cargado frenado con cuerdas;
  - el taller: unos 18 bloques con marcas, 4 fustes de una pieza sobre calzos, un capitel a medio tallar, la sierra de arena y agua, carros de bueyes, el cobertizo con la fragua y una grúa de mástil y pluma con su torno. Al principio era de travesaño con el bloque colgado y parecía una horca; se cambió;
  - el altar de Hércules;
  - la majada con choza, prensa, quesos grandes, cercado y ovejas;
  - viñas y castaños;
  - los caminos hacia el puerto de Luna (sur) y hacia Liguria (oeste).
- 13 estelas. Se conservan `marmor_lunense` y `lun_marmol` (con textos nuevos). Son nuevas `lun_cantera`, `lun_escombreras`, `lun_rampa`, `lun_taller`, `lun_sierra`, `lun_hercules`, `lun_emperador`, `lun_apuanos`, `lun_queso`, `lun_vino` y `lun_puerto`.
- Personajes nuevos: Lucio, maestro cantero; Tercio, aserrador; Aulina, quesera; y Primo, boyero. Informe: `lu80Report` (219).
- Prueba sin pantalla: 39 bloques, 13 estelas, 4/4 personajes, 16 mallas, 0 errores.

## v477 (21/12) · El bosque Ciminio en el año 80 (480)
- Nuevo módulo `480_ciminia_80.js` (`?ci80=0` lo apaga). Es un destino de naturaleza (093).
  - Se conservan el bosque (123 y 125), la fauna (124), los oficios (132), el carbonero (098) y Fauno (`NAT_NY.ciminia`, que pasa al bosque sagrado).
  - El «extra» de 093 se envuelve: se calla el altar, se reserva sitio (lago, bosque sagrado, barranco, caminos, piaras, aprisco y campamento) y después se construye `ci80`.
  - `SIMPLE_RO.ciminia`: sin estelas (se rehacen aquí), una sola casa en el campamento, y el lago en su sitio nuevo. `MF.ciminia` queda vacío (su estanque y su templete sobraban).
- Relieve (`ciShape`, envolviendo `sqMount`):
  - la cubeta del lago (`CI_L`), con el agua a la altura del mar del juego y el borde a unos 72 m, con un collado al oeste;
  - el monte cónico pegado a la orilla norte;
  - el barranco de las tumbas al noroeste (`CI_GO`), con su bajada (`CI_RAMP`);
  - un rellano para el bosque sagrado.
- Contenido:
  - el embarcadero con barcas, nasas, la cabaña de los pescadores con redes, y cañaverales en la orilla;
  - el bosque sagrado: un corro de robles viejos, el altar de Silvano, un templete rústico de madera y exvotos colgados;
  - en el barranco, 14 fachadas talladas (`ciFacade`), «casas» con su puerta falsa y «templos» con columnas y frontón, cada una con la puerta de verdad y escalones al pie;
  - las paredes de tufo del barranco son cajas verticales, porque la malla del terreno (celdas de unos 8 m) no puede hacer un cortado tan brusco. Tienen un hueco para la bajada;
  - el arroyo del barranco (`addRiver`);
  - piaras de cerdos bajo los robles;
  - el aprisco con cercado, choza y ovejas (`sheep`);
  - dos carboneras más, con sacos;
  - el campamento de leñadores: troncos apilados, el carro con bueyes y el banco de serrar;
  - unos 260 robles en las laderas del cráter (las copas, en una sola malla);
  - los caminos: la Vía Cassia hacia Sutrium y hacia Etruria, la bajada al lago y la del barranco.
- 14 estelas. Se conservan `ciminia_livio` y `lago_vico` (con texto nuevo). Son nuevas `ci_caminos`, `ci_fabio`, `ci_cubeta`, `ci_virgilio`, `ci_pesca`, `ci_lucus`, `ci_axia`, `ci_fachadas`, `ci_cerdos`, `ci_carbon`, `ci_madera` y `ci_sutrium`. Sigue la de 123 (`bosque_ciminia`).
- Personajes nuevos: Larth, el porquero del cuerno (Polibio XII 4); Velia, la pescadora; Gayo, el pastor; y Aruns, el guardián del bosque sagrado.
- Informe en la prueba de rendimiento: `ci80Report` (219).
- Prueba sin pantalla: 14 fachadas, 14 estelas, 4/4 personajes, 16 mallas, 0 errores.

## v476 (21/12) · Tarquinii en el año 80 (479)
- Nuevo módulo `479_tarquinii_80.js` (`?tq80=0` lo apaga). El prefijo es `tq`, porque `tar` ya lo usa Tarento (469).
  - Destino principal `etruria`. Se envuelven `sqMount` (relieve nuevo, que se funde con el viejo a partir de m>490), `defineRomaDests` (quita los allanamientos `civ`, `ara` y `necro`, y fija `I.town`, `I.tint` y `GR_URB`), `buildIslandMesh` (color), `SQ_PATH_FIX` (rutas a ciminia, lunae y aemilia) y `destTrees` (reservas).
  - El bloque «VII. Etruria» de 028 queda tras la guarda `TQ80`. `MF.etruria` queda vacío.
- Relieve (`tqShape`):
  - la meseta de la Civita a 36 m, con cortados de tufo (polígono `TQ_WALL`), y cuatro caminos tallados (`TQ_RAMP`) que suben a las puertas;
  - la colina de Monterozzi (`TQ_RIDGE`), unos 18 m sobre el valle;
  - la llanura de la costa, con el mar al sur;
  - el valle del Marta, al oeste (`TQ_RIV`, con `addRiver`);
  - llanos para Graviscas, para la tumba pintada y para las cabezas de los dos puentes.
- Contenido:
  - la muralla de tufo con torres y cuatro puertas en arco;
  - el foro con pórticos toscanos, un templo, la basílica, calles, 46 casas y huertos;
  - el gran templo («Ara della Regina») en su plataforma con escalinata al este, los caballos alados en el frontón y tres pedestales de los elogios de los Espurinna;
  - 56 túmulos con anillo de tufo, puertas de cámara y cipos, en una sola malla;
  - la tumba pintada, en la que se puede entrar (`tqTomb`, `tqPaint`): el banquete con leopardos en el frontón, danzas y músicos, el mar con la barca, los delfines y el muchacho que se tira al agua; el techo a cuadros; el banco con el sarcófago;
  - dos puentes de tres arcos (`ascBridge`): el de la Vía Aurelia, junto a la costa, y el del camino del oeste, a la llegada;
  - Graviscas: muralla, calles, templo, almacenes, casas, el muelle en el río con barcazas, barcos en el mar, y barcas y redes en la playa;
  - el viejo santuario griego con el ancla de Sóstrato;
  - la posada y el miliario de la Aurelia;
  - las balsas y los bastidores del lino;
  - el campo de Tages, con un arado, dos bueyes y un mojón;
  - campos de trigo, lino, viñas y olivos.
- 17 estelas. Se conservan los ids viejos (`tarquinios`, `haruspices`, `lengua_etrusca`, `ara_regina`, `doce_pueblos`, `mujeres_etruscas`, `tumbas_pintadas` y `etr_monterozzi`, este con texto nuevo). Son nuevas `tar_foro`, `tar_elogia`, `tar_murallas`, `tar_tages`, `tar_lino`, `tar_marta`, `tar_aurelia`, `tar_graviscas` y `tar_sostrato`.
- Personajes nuevos:
  - Ramta, de los Velcha, junto a la tumba pintada (palabras etruscas);
  - Larcia, la tejedora de lino;
  - Arnth, el labrador (Tages y la profecía de Vegoia);
  - Tito, el marinero de Graviscas.
  - Aulo Espurinna (022) pasa al foro.
- Las rocas de las laderas no salen sobre los caminos tallados: se reservan con `footprints`.
- Informe en la prueba de rendimiento: `tq80Report` (219).
- Prueba sin pantalla: 46 casas, 56 túmulos, 17 estelas, 4/4 personajes, 24 mallas, 0 errores.

## v475 (21/12) · El Rubicón en el año 80 (478)
- Nuevo módulo `478_rubicon_80.js` (`?rub80=0` lo apaga). Es un destino de naturaleza (093).
  - Se conservan el bosque de ribera (123, con su estela `bosque_rubico`), la fauna, los oficios, la «Patria» de Lucano (`NAT_NY`), el veterano y la escena `cesar_rubicon`; su sitio (30,15) queda libre.
  - El «extra» de 093 se envuelve: se calla `addRiver` (el río recto). Antes se reserva sitio (pueblo, caminos, ribera, campos), y después se construye `rub80`.
  - Las estelas de la llegada se rehacen aquí. `MF.rubico` queda vacío (su río y su pasarela de tablas sobraban).
- El terreno ya era un llano: solo se envuelve `sqMount` para las cabezas del puente, 4 m sobre el llano.
- Contenido:
  - el río serpenteante con agua rojiza (`addRiver` con color);
  - la Vía Emilia recta (`rubZA`), con miliarios, y el puente de tres arcos (`ascBridge`);
  - la posta del correo (`ostCourt`) con caballos, heno y carro; la taberna y unas casas; tumbas;
  - las lindes de los campos en cuadrícula cada 70 m (`rubLane`), con trigo, viñas y granjas con almiares;
  - álamos y cañas en la ribera y bueyes en un prado;
  - el camino de Ravena hacia el norte y un ramal a la llegada.
- Caminos (`RUB_ROUTES`): aemilia al oeste, umbria al este y ravenna al norte.
- 12 estelas. Se conservan los ids alea y rub_rio. Son nuevas rub_nombre, rub_frontera, rub_memorias, rub_noche, rub_lucano, rub_puente, rub_emilia, rub_posta, rub_centuria y rub_vino.
  - Suetonio y Plutarco van en futuro; Lucano ya ha muerto (65 d.C.).
  - En el 80 el río ya no es frontera: la Galia Cisalpina se unió a Italia en el 42 a.C.
- Personajes (`QJ.h.rub`): Hostilio, mozo de la posta; Fadia, viñadora; Orbilio, maestro con sus alumnos; Sexto, carretero.
- `rub80Report()` añadido a la prueba (219).
- Prueba sin ventana: 20 casas, 12 estelas, 4/4 personajes, 19 mallas, 0 errores. Las capturas muestran el río, el puente, el pueblo con viñas y el bosque. El puente se subió de 2,4 a 4 m sobre el llano para que se vieran los arcos.

## v474 (21/12) · Las fuentes del Clitumno en el año 80 (477)
- Nuevo módulo `477_clitumno_80.js` (`?cli80=0` lo apaga). Es un destino de naturaleza (093).
  - Se conservan el bosque (123, con su estela `bosque_clitumno`), la fauna, los oficios, las posadas y el miliario.
  - El «extra» de 093 se envuelve: mientras corre se callan `natSpring`, `natAltar` y `addRiver` (su manantial, su río y sus altares). Antes se reserva sitio para que el bosque no invada, y después se construye `cli80`.
  - En `SIMPLE_RO.clitumno` cambian el sitio y la forma del templo (mira al oeste), se quitan las estelas de la llegada (se rehacen aquí), quedan casas mínimas y la náyade (`NAT_NY`) se mueve junto al estanque.
  - `MF.clitumno` queda vacío. La altura de la llegada se corrige envolviendo `defineSimple`.
- Relieve (`cliShape`): el terreno era un macizo de 300 a 500 m. Ahora es un valle llano de norte a sur (`cliF`, unos 285 m, baja hacia el norte) que se funde con los montes originales a los lados. Además:
  - la colina de los cipreses al este;
  - el estanque excavado al pie;
  - la colina de Spoletium al sur, con la cumbre allanada;
  - explanadas en las cabezas del puente.
- Contenido:
  - el estanque con agua semitransparente, monedas y piedrecitas en el fondo y las venas que borbotean;
  - el río navegable (`addRiver`), con barcas aguas arriba del puente y un embarcadero para bañarse aguas abajo;
  - el puente de un arco;
  - 5 capillas, dos de ellas con fuentecilla, y altares ante el templo;
  - unos 190 cipreses en la colina; fresnos y álamos en las orillas;
  - los baños y la posada de Hispellum;
  - dos villas con pórtico;
  - Spoletium con muralla, torres, templo y casas;
  - siete bueyes blancos, campos y olivos.
- Caminos (`CLI_ROUTES`): la Flaminia de norte a sur (hacia umbria) y el camino de picenum hacia el este. Hay ramales a la llegada, al templo, al puente, a las villas y a Spoletium.
- 13 estelas. Se conservan los ids clitumno_plinio y cli_fuente. Son nuevas cli_templo, cli_capillas, cli_paredes, cli_puente, cli_barcas, cli_banos, cli_bueyes, cli_flaminia, cli_spoletium, cli_caligula y cli_villas. Plinio el Joven aparece en futuro: en el 80 tiene dieciocho años.
- Personajes (`QJ.h.cli`): Atilio, guardián del templo; Sabina, de los baños; Opio, barquero; Lucio, viajero que escribe en la pared.
- `cli80Report()` añadido a la prueba (219).
- Prueba sin ventana: 21 casas, 13 estelas, 4/4 personajes, 22 mallas, 0 errores. Las capturas muestran la colina de cipreses, el estanque y el templo, los baños, la Flaminia y la colina de Spoletium. Después de la prueba se cambió la copa de los fresnos.

## v473 (21/12) · Ariminum en el año 80 (476)
- Nuevo módulo `476_ariminum_80.js` (`?ari80=0` lo apaga). El bloque Umbria de 028 queda guardado por `ARI80`. `MF.umbria.build` queda vacío: su espigón sobraba y su anfiteatro es de época de Adriano, posterior al año 80.
- Orientación del mapa: el mar queda al norte, así que el oeste del mapa es el noroeste real y el este es el sureste real.
- Relieve (envuelve `sqMount`, `ariShape`):
  - una llanura de costa casi plana, con la playa (`ariCoast`) y el mar;
  - la ciudad en un llano a 5 m;
  - junto a los ríos, el terreno baja a unos 2,3 m;
  - explanadas a la altura del tablero en las cabezas de los dos puentes.
- Ríos (`riverRibbon`, que también excava): el Ariminus (Marecchia, `ARI_MA`) al oeste y el Aprusa (Ausa, `ARI_AU`) al este. Los dos llegan al mar.
- Muralla `ARI_WALL` (8 vértices) con torres y cuatro puertas: el Arco de Augusto al este (`ariArch`), la del puente al oeste, la Montanara al sur (dos arcos) y la del mar al norte.
- El Arco de Augusto (`ariArch`) es la puerta de la Flaminia: un vano de 17 m con columnas corintias, medallones, frontón, ático y una cuadriga con estatua (la estatua es hipotética).
- Puentes (`ascBridge`):
  - el de Tiberio, de piedra de Istria, con 5 arcos y pretil blanco;
  - el del Aprusa, con un arco.
- Ciudad:
  - el decumano (de la Flaminia a la Emilia) y el cardo, del mar a la Montanara;
  - el foro en el cruce, con pórticos de tiendas, estatuas, la tribuna y puestos;
  - el templo al norte del foro (rot 0, mira al sur) y la curia;
  - calles en cuadrícula y 94 casas.
- Fuera de la muralla:
  - el puerto en la boca del río: muelle, almacenes (`ostCourt`), barcazas con ánforas y tres barcos;
  - la playa con barcas varadas, redes tendidas y cestos;
  - tumbas en la Flaminia y en la Emilia, una posada con miliario;
  - los campos repartidos en cuadrícula (lindes cada 70 m) con trigo, viña y granjas.
- Caminos (`ARI_ROUTES`): rubico por el puente y la Emilia; soracte por el Arco y la Flaminia; clitumno por la Montanara.
- 16 estelas. Se conservan los ids umb_ariminum, arco_augusto, puente_tiberio, rubicon y umbros. Son nuevas ari_foro, ari_templo, ari_flaminia, ari_puerto, ari_playa, ari_marecchia, ari_aprusa, ari_montanara, ari_tumbas, ari_campos y ari_domus.
- Personajes (`QJ.h.ari`): Sexto, pescador; Cornelia, armadora; Quinto, agrimensor; Vibia, posadera. `NPC_POS.cesio` (el encargado de la Flaminia, de 022) está junto al Arco.
- `ari80Report()` añadido a la prueba (219).
- Prueba sin ventana: 94 casas, 16 estelas, 4/4 personajes, 21 mallas, 0 errores. Las capturas muestran el Arco, el foro, el puente de Tiberio, el puerto y la playa.

## v472 (21/12) · Asculum en el año 80 (475)
- Nuevo módulo `475_asculum_80.js` (`?asc80=0` lo apaga). El bloque Picenum de 028 queda guardado por `ASC80` (como el del Samnio). `MF.picenum.build` queda vacío porque repetía lo que se hace aquí.
- Relieve (envuelve `sqMount`, `ascShape`): la meseta de la ciudad (unos 42 m, baja un poco hacia levante); el Tronto al norte (`ASC_TR`) y el Castellano al este (`ASC_CA`), los dos en garganta, con el lecho excavado y agua (`riverRibbon`). Explanadas para el teatro y la terraza de la Annunziata; la colina de la cantera de travertino tiene el frente en escalones.
- Muralla `ASC_WALL` (12 vértices) con torres cuadradas y cuatro puertas: la Gémina (dos arcos, hacia la Salaria y Roma), la de Solestà (al norte), la de Cecco (al este) y la del sur (hacia el Samnio).
- Puentes de travertino macizos con arcos (`ascBridge`): el de Solestà sobre el Tronto, con un arco de unos 25 m, y el de Cecco sobre el Castellano, con dos arcos.
- Contenido: el foro con pórticos corintios y puestos; el templo (bajo San Gregorio); la curia; calles en cuadrícula y dos pasadas de casas (104); el anfiteatro; el teatro al pie de la colina; la terraza de la Annunziata con bóvedas y un templo; manzanos (las manzanas picenas de Horacio), olivares, la cantera con un buey y tumbas fuera de la Gémina.
- Caminos (`SQ_PATH_FIX`): hacia el Clitumno por la Gémina y la Salaria; hacia Atenas y hacia el Samnio por el sur.
- 17 estelas. Se conservan los ids asculum, ventidio, salaria, picenos y pic_solesta. Son nuevas pic_gemina, pic_cecco, pic_foro, pic_templo, pic_teatro, pic_asedio (el asedio del 89 a.C., sin escenas violentas), pic_anfi, pic_grotte, pic_travertino, pic_olivas, pic_manzanas y pic_tronto.
- Personajes (`QJ.h.asc`): Fulvio, cantero; Asinia, frutera; Pacuvio, arriero de sal; Ofilio, actor. `NPC_POS.ventidio_nieto` se movió al foro.
- `asc80Report()` añadido a la prueba (219).
- Prueba sin ventana: 104 casas, 17 estelas, 4/4 personajes, 14 mallas, 0 errores. Las capturas muestran la puerta Gémina, la muralla, el teatro y los dos puentes sobre sus ríos.

## v471 (21/12) · Las Horcas Caudinas en el año 80 (474)
- Nuevo módulo `474_caudium_80.js` (`?cau80=0` lo apaga). Es un destino de naturaleza (093): se conservan el robledal, la fauna, los oficios, el yugo, el altar, la posada, el miliario y las tumbas de 093. `MF.caudium.build` queda vacío porque su yugo repetía el de 093; su estela `cau_yugo` se rehace aquí.
- Relieve (envuelve `sqMount`, semilado 550) con la descripción de Livio IX 2:
  - un llano con hierba y agua (`cauPlain`), dentro de una elipse (`cauE`), cerrado por montes;
  - dos pasos estrechos (`CAU_GORGES`): suelo de 20 m y paredes con pendiente 1,25. El de poniente se abre hacia Capua y la Campania; el del norte va hacia el Samnio. En el borde, el suelo llega a la altura original del terreno (`CAU80.cache`).
  - Explanadas para el pueblo, la villa, la granja y la era; una hondonada donde el arroyo muere en un cañaveral.
- La llegada se ajusta envolviendo `defineSimple`. Los caminos de salida pasan por los pasos (`CAU_ROUTES` en `SQ_PATH_FIX`).
- El «extra» de 093 se envuelve: reserva sitio (pueblo, villa, olivar, campos, calzada, arroyo) antes de plantar el robledal, y `cau80` construye después.
- Contenido:
  - la Vía Apia empedrada, con miliarios;
  - el arroyo (`riverRibbon`) y el cañaveral;
  - Caudium: la posta con establo, abrevadero y mulas; un templo, una fuente, casas, tabernas y tumbas;
  - la villa de Cocceyo en la ladera;
  - los olivos del Taburno;
  - trigo, una era con buey y una granja;
  - unos 700 robles y encinas en las laderas, de una sola malla;
  - peñas en los pasos y un fortín samnita.
- El texto de la posada de 093 (`caupona_caudi`) se corrige: las ranas y los mosquitos de Horacio eran del Foro de Apio; aquí fue la villa de Cocceyo y los bufones.
- 14 estelas y 4 personajes (`QJ.h.cau`): un guía, un mulero de la posta, una posadera y un olivarero. Informe: `cau80Report`.

## v470 (21/12) · Saepinum en el año 80 (473)
- Nuevo módulo `473_saepinum_80.js` (`?sae80=0` lo apaga). El bloque del Samnio de 028 queda detrás de `if(SAE80.on){sae80(...)}else{...}`. Se mantiene el Pietrabbondante de 317 (`MF.samnium`).
- Mapa girado unos 45°: el tratturo, que de verdad va de noroeste a sureste, aquí va de oeste a este.
- Relieve: envuelve `sqMount`. Dentro de la muralla (`SAE_WALL`), un llano algo inclinado (`saeT`) que se funde con el valle en 36 m. Colores propios (`saeCol`): tierra pisada en la ciudad y la cañada más verde.
- Caminos (`SAE_ROUTES` en `SQ_PATH_FIX`): Praeneste y Roma salen por la puerta de Bovianum, Picenum por la del Tammaro, Caudium por la de Terravecchia y Apulia por la de Beneventum.
- Contenido:
  - la muralla con torres redondas cada ~40 m (`saeWalls`) y cuatro puertas con arco; en la de Bovianum, las estatuas de los prisioneros;
  - el decumano (el tratturo) y el cardo;
  - el foro con bases de estatuas, pórtico y puestos; el templo, la curia, la basílica, el mercado con patio de seis lados y pila;
  - la fuente del grifo y el teatro con la grada apoyada en la muralla;
  - el molino de panadero con su asno, el taller de lana con telar de pesas, la casa del impluvio, casas y huertos;
  - fuera:
    - los mausoleos de los Numisios y de Ennio Marso, con otras tumbas;
    - el puesto que cuenta las ovejas para el arrendatario de los pastos (la *scriptura*);
    - la cañada con mojones, rebaños y perros blancos;
    - el río Tammaro (`riverRibbon`) con su puente, campos con una granja;
    - la vieja fortaleza samnita del monte.
- 22 estelas. Se conservan los ids `saepinum`, `tratturo` y `guerras_samnitas`; `pietrabbondante` desaparece porque ya está `sam_pietra`.
- 4 personajes (`QJ.h.sae`): el contador de ovejas, una tejedora, un panadero y un liberto de los Neracios. Gavio se mueve a la cañada. Informe: `sae80Report`.

## v469 (21/12) · La Sila en el año 80 (472)
- Nuevo módulo `472_sila_80.js` (`?sil80=0` lo apaga). La Sila es un destino de naturaleza (093). Todo lo que ya tenía se conserva:
  - el bosque (123 y 125), la fauna (124) y los oficios (132);
  - el carbonero (098), los hornos y el altar de Silvano.
- Se añade el trabajo del bosque según Dionisio de Halicarnaso XX 15:
  - Relieve: envuelve `sqMount` (semilado 575). Allana las explanadas de los campamentos (`SIL_C`) y abre el cauce del arroyo (`SIL_RIV`, con la altura del lecho en `SIL_RIVH`). Todo lo demás es el relieve de antes.
  - Para que el bosque no crezca encima, el «extra» de 093 se envuelve: los campamentos y el arroyo se reservan antes de plantarlo, y `sil80` construye después. `MF.sila.build` queda vacío: sus conos de pez y sus troncos se rehacen aquí.
  - El arroyo, que hace de alto Neto: el agua y troncos que bajan flotando. Los troncos son una suposición.
  - La fábrica de pez de la compañía:
    - hornos cerrados con su canal y su caldero;
    - pilas de leña de pino, calderas al fuego y tinajas;
    - chozas, la casa del capataz y pinos sangrados.
  - El campamento de los leñadores:
    - troncos apilados y el foso de aserrar, con dos aserradores;
    - el cobertizo de los remos y las pértigas, chozas y tocones.
  - Una yunta de bueyes (`oxGeo`) arrastra un tronco para mástil, con su boyero.
  - El almacén de la compañía junto al camino, con tinajas y asnos cargados (`donkey`).
  - El campamento de verano de los pastores: chozas, redil con ovejas y quesos.
  - Un grupo de pinos enormes. Las sendas entre todo ello.
  - Los troncos redondos se funden en una sola malla (`mergeGeos`).
  - 12 estelas y 4 personajes (`QJ.h.sil`): el agente de la compañía, un boyero, un carpintero de remos y una pastora. Informe: `sil80Report`.

## v468 (20/12) · Regium en el año 80 (471)
- Nuevo módulo `471_regium_80.js` (`?reg80=0` lo apaga). Regium era un destino sencillo (`SIMPLE_RO.regium`, 012) con `MF.regium` (316) encima.
  - Cambios en el destino sencillo:
    - Fuera el monte, el templo romano genérico y las casas.
    - La llegada pasa a la plaza del puerto (`o.arr`); antes caía en la playa.
    - `MF.regium.build` llama a `reg80`. Melanto (022) se coloca en el muelle mediante una envoltura de `buildSimple`.
    - El id de estela `regium_estrecho` se conserva, porque lo usan 038 y 052.
  - Relieve propio (`regShape`). El cuadrado mide 550 de semilado: la forma propia llega a 490.
    - Las terrazas suben desde el mar: la marina, la ciudad baja, la ciudad alta y la acrópolis. Detrás, los montes.
    - El Apsias al sur (`REG_APS`) y un torrente al norte (`REG_ANN`).
    - Al otro lado del agua, una cresta hace de costa de Sicilia. Es una licencia: está mucho más cerca de lo real.
  - `SQ_PATH_FIX` (envuelto) lleva el camino de la salida a la puerta norte.
  - La ciudad:
    - La muralla griega, que baja hasta el mar, con cuatro puertas.
    - El puerto, con muelles, espigón, barcos, barcas y almacenes.
    - El foro con su templo.
    - Los baños de la orilla en obras, con andamios y piedras: el emperador Tito los reconstruye tras los terremotos (CIL X 6).
    - El teatro en la ladera, mirando al estrecho.
    - El gimnasio y el templo griego de la acrópolis.
    - Calles y casas, solo donde el suelo no es muy empinado (`regFlat`).
  - Fuera de la muralla:
    - Los puentes, la vía de Capua y sus tumbas.
    - La higuera y la vid del oráculo junto al Apsias (Diodoro VIII 23).
    - La columna del estrecho.
    - La atalaya de los pescadores de pez espada (Polibio, citado por Estrabón I 2), con su vigía y sus barcas.
    - Cabras en los montes.
  - 286 casas, 19 estelas y 4 personajes (`QJ.h.reg`): pescador de pez espada, maestro de obras de los baños, maestra de Homero y hortelano del Apsias. Ninguno repite lo que cuenta Melanto. Informe: `reg80Report`.
  - Reutiliza `paeBridge`, `paeAltar`, `paeLineD` y `paeSegT` de 470.

## v467 (20/12) · Paestum en el año 80 (470)
- Nuevo módulo `470_paestum_80.js` (`?pae80=0` lo apaga). Paestum era un destino principal (028, bloque `lucania`) con `MF.lucania` (317) encima. El bloque de 028 queda tras `if(PAE80.on)`, y `MF.lucania.build` queda vacío. `paePre` (envuelve `defineRomaDests`) quita las explanadas `I.sanct` e `I.town` y las rehace como objetos.
  - El mapa está girado: el mar (de verdad al oeste) queda al sur. El norte de verdad queda al oeste del mapa.
  - Relieve propio (`paeShape`, sobre `sqMount`). El cuadrado mide 600 de semilado: la forma propia llega a 540.
    - El banco de travertino de la ciudad, un poco más alto. Las colinas del interior al norte. La costa en z ≈ 300.
    - El Silaro al oeste (`PAE_SELE`) y el Salso al este (`PAE_SALSO`). La marisma junto a la boca del Salso (`paeMarsh`), con charcas y cañas.
  - `SQ_PATH_FIX` (envuelto, `PAE_ROUTES`):
    - El camino de Campania sale por la puerta Áurea y cruza el puente del Silaro.
    - El del interior sale por la puerta Sirena.
    - Los del sur salen por la puerta de la Justicia y cruzan el puente del Salso.
  - La ciudad:
    - La muralla irregular (`PAE_WALL`), con cuatro puertas y torres.
    - La Vía Sacra, de puerta a puerta.
    - El santuario de Hera, con su recinto, los dos templos (`temple` rot 0, a tamaño real), altares, exvotos y estatua.
    - El templo de Atenea con su altar y su recinto.
    - El foro, con pórticos, tiendas y puestos. El templo del foro («de la Paz») y el comicio con gradas.
    - El anfiteatro, la piscina, el heroon cerrado, calles en cuadrícula y casas.
  - Fuera:
    - Los rosales a los dos lados del camino de la puerta Marina, con un puesto de rosas.
    - Barcas en la playa y tumbas en los caminos.
    - El Hereo del Silaro (templo, altar y tesoro), mucho más cerca que en la realidad.
    - Ovejas en la llanura.
  - 164 casas. 22 estelas: se conservan los ids `templos_paestum`, `posidonia`, `rosas_paestum` y `brucio`. `NPC_POS.hostilia` queda junto al puesto de rosas.
  - 4 personajes (`QJ.h.pae`): coronero, alfarero de exvotos, guardián del Hereo y veterano de la flota de Miseno. Ninguno repite lo que cuenta Hostilia. Informe: `pae80Report`.

## v466 (20/12) · Tarento en el año 80 (469) y correcciones
- Nuevo módulo `469_tarentum_80.js` (`?tar80=0` lo apaga). Tarento era un destino sencillo (`SIMPLE_RO.tarentum`, 109) con `MF.tarentum` (316) encima. Se rehace según Estrabón VI 3, 1:
  - Relieve propio (`tarShape`, sobre `sqMount`). El cuadrado mide 550 de semilado: la forma propia llega a 490 y se funde con la original hasta 550.
    - El Mar Grande al sur (`tarZS`). El Mar Piccolo al norte, con dos senos y el estrecho entre ellos (`TAR_MP`).
    - El canal de la boca al oeste (x −400), con un puente. El río Galeso, que desemboca en el segundo seno.
  - Ajustes al destino sencillo:
    - Fuera los montes, el templo y las casas genéricas. El ágora y el templo pasan a sus sitios, y las estelas de 109 se rehacen aquí con los mismos ids.
    - `MF.tarentum.build` llama a `tar80`. El extra de 109 deja solo el muelle de los barcos (`r3Sea`). El objeto `r3:murex` pasa al taller de púrpura.
    - El purpurario se coloca después de `buildSimple` (envoltura), que lo ponía en la llegada.
  - `SQ_PATH_FIX` (envuelto) lleva los caminos de tierra al puente del canal y a la puerta del este.
  - La acrópolis:
    - El templo dórico arcaico, con sus columnas gruesas, y unas pocas ofrendas.
    - Una muralla con puerta la separa de la ciudad.
  - La parte habitada:
    - El ágora espaciosa con pórticos y el Zeus de bronce de Lisipo (unos 22 m con el pedestal), el gimnasio con la pista cubierta y el teatro de cara al mar.
    - El puerto en la laguna, con muelles, almacenes, barcos, barcas y redes.
    - El taller de púrpura, con tinas, montones de conchas y lana teñida.
  - Al este, dentro de la gran muralla, las tumbas entre huertos: naískoi (`tarNaiskos`) y tumbas de cámara. Fuera, junto al Galeso, ovejas «con abrigo».
  - 19 estelas y 4 personajes (`QJ.h.tar`): pescador, tejedora, maestro de música e hijo de un veterano de Nerón. Informe: `tar80Report`.
- Correcciones:
  - 316: Tarento no fue «la única colonia de Esparta». Fabio «la tomó», no «la saqueó».
  - Fuera el anfiteatro de 316, de fecha dudosa, y la muralla cuadrada.

## v465 (20/12) · Brundisium en el año 80 (468) y correcciones
- Empieza la Regio II (Apulia et Calabria). Nuevo módulo `468_brundisium_80.js` (`?bru80=0` lo apaga). El mapa «Apulia et Calabria · Brundisium» (`apulia`, destino principal de 028) se rehace:
  - Relieve propio (`bruShape`, sobre `sqMount`). El cuadrado de este mapa mide 575 de semilado, no 650: la forma propia llega hasta 515 y se funde con la original hasta 575.
  - El puerto interior: dos brazos de mar (`BRU_ARMS`, polilíneas con anchura) que se abren desde el canal de la boca «como la cornamenta de un ciervo» (Estrabón VI 3, 6). El puerto exterior y tres islas (`BRU_ISL`). La ciudad, en una loma baja (9,5 m) en la lengua de tierra entre los dos brazos (`BRU_POLY`).
  - `bruPre` (envuelve `defineRomaDests`) quita el allanado viejo de `I.town`. `I.town` pasa a ser un objeto suelto en el foro, y la llegada se pone a la altura del terreno nuevo.
  - `SQ_PATH_FIX` (envuelto) hace que los caminos de tierra de las tres salidas sigan los caminos de verdad y entren por la puerta de la muralla, en lugar de cruzarla: la Vía Apia desde Tarento, el camino de Lucania y el de las mulas (Canusio).
  - Ciudad: la Vía Apia llega hasta el agua. Calles en cuadrícula solo donde hay tierra seca (`bruStreet`). Muralla por el lado de tierra con la puerta de la Apia. Foro con pórticos, puestos y templo; una casa con baños; un taller de espejos de bronce; muelles con bolardos en las dos orillas; almacenes; cinco barcos y cinco barcas; 180 casas.
  - Fuera: tumbas en los dos caminos, viveros de ostras (estacas en el brazo sur), dos rebaños.
  - `MF.apulia` se apaga. Tenía dos espigones y una columna; las columnas del puerto son posteriores.
  - Color de tierra dentro de la ciudad (`bruCol`), también después de los biomas de 222. Las zonas sin árboles (`BRU80.res`) solo se aplican mientras `destTrees` planta este mapa.
  - 19 estelas. `bruSt` aparta a tierra las que caen en el agua, y el informe avisa si alguna queda mojada (`BRU80.wet`). Se conservan los ids viejos (`brundisium`, `fin_apia`, `virgilio_muerte`, `calabria`), porque 453 busca `brundisium`.
  - 4 personajes (`QJ.h.bru`): broncista, estudiante camino de Atenas, pastor mesapio y vendedora de ostras. Informe: `bru80Report`.
- Correcciones:
  - Dirraquio y Apolonia están en la costa de Iliria, no «en el Epiro» (028, y en 022 el resumen y la pregunta de Pactumeio).
  - Estela `calabria`: Ennio nació en Rudias; Pacuvio pasa a su propia estela (`bru_pacuvio`).
  - Estela `fin_apia`: se distingue la Apia, por Tarento, del camino de mulas, por Canusio, que es el que siguió Horacio. Licencia: las columnas son posteriores.
  - Estela `virgilio_muerte`: el encuentro con Augusto en Atenas y la fecha (21 de septiembre), según Donato.

## v464 (20/12) · Neápolis en el año 80 (467) y correcciones
- Nuevo módulo `467_neapolis_80.js` (`?nea80=0` lo apaga). El mapa «Latium et Campania · Neápolis» (`campania`, destino principal de 028) se rehace:
  - Relieve propio (`neaShape`, sobre `sqMount`): meseta de la ciudad (`neaHC`) que baja hacia el mar; Capodimonte al norte, con un valle para el camino de Capua y un corte en la toba; Posilipo al oeste; Pizzofalcone y el islote de Megaride; el Sebeto entre pantanos; la ensenada del puerto; el Vesubio en la esquina sureste.
  - El Vesubio no puede ir más lejos: pasado el borde (650) empieza el cuadrado vecino, el de Pompeya.
  - `neaPre` (envuelve `defineRomaDests`) quita los allanados viejos (`I.town`, `I.pomp`, `I.tomb`) y el monte del Vesubio cercano. `I.town` pasa a ser un objeto suelto en el ágora (18,−5), porque 071, 072, 073 y 076 colocan cosas a su lado.
  - Ciudad en cuadrícula: tres plateias (z −170, −60, 50), 17 callejones cada 36 m y muralla con cinco puertas. Ágora con pórticos, fuente, puestos y macellum con tholos. Al norte de la plateia del medio: templo de los Dioscuros, odeón y teatro. Además, unas termas y 367 casas.
  - Fuera: el puerto con muelles, almacenes, barcos y barcas; los Sebastá (templo y pórtico con las listas); casas en Pizzofalcone; la villa de Lúculo en Megaride; la Crypta Neapolitana con la tumba de Virgilio; las tumbas talladas de la colina y las del camino de Capua; los arcos del acueducto de Serino; puentes sobre el Sebeto.
  - Caminos a las seis salidas (`edgeSlots('campania')`).
  - La Crypta no se puede recorrer. Un corte estrecho para el túnel no sobrevive: la rejilla del terreno es de 8 m y 185 suaviza las pendientes, así que el camino acababa subiendo por encima. Ahora la boca del túnel es una fachada al pie de Posilipo (`NEA80.cry`), y el camino de Cumas cruza la colina por un collado (z −172), como la vieja via per colles. La estela lo cuenta como licencia.
  - Color: tierra dentro de la muralla y ceniza en el Vesubio (`neaCol`). Se aplica en `I.tint` y otra vez después de los biomas de 222 (envoltura exterior de `buildIslandMesh`).
  - Zonas sin árboles: `NEA80.res` se mete en `footprints` solo mientras `destTrees` planta este mapa. Una huella grande fija es peligrosa: 030 la marcaría en la rejilla de caminos, 151 haría creer que estás bajo techo, etc.
  - 20 estelas y 4 personajes (`QJ.h.nea`: efebo, refugiada de Herculano, piloto alejandrino, citaredo). Informe: `nea80Report`.
- Cambios en otros módulos:
  - 028: el bloque de Neápolis llama a `nea80` cuando está encendido.
  - 316: `MF.campania` se apaga. El anfiteatro de Puteoli estaba en este mapa; su estela `cam_puteoli` pasa a la boca del túnel, sin las «cuarenta mil personas».
  - 438: el campamento de refugiados va fuera de la muralla, al este (`NEA_C.camp`).
- Correcciones:
  - El Vesubio estaba a unos cuatrocientos metros de la ciudad, y a su lado había una Pompeya de piezas sueltas. Pompeya ya tiene su propio mapa.
  - La estela `pompeya` (la buscan la misión de 305 y la clase de 416) pasa al mapa de Pompeya (466). Antes decía que Tito «ha dado a los damnificados los bienes de los muertos sin herederos»; ahora dice que se usan para reconstruir las ciudades (Suetonio, Tito 8, 4).
  - La tumba de Virgilio pasa al camino de Puteoli, junto al túnel, como dice Donato.

## v463 (20/12) · Pompeya en el año 80 (466) y correcciones
- Nuevo módulo `466_pompeya_80.js` (`?pom80=0` lo apaga). En el año 80 Pompeya está enterrada, así que el mapa muestra la llanura de pómez (`pomShape`, sobre `sqMount`):
  - El Vesubio al noroeste, con la cima rota y humo. Antes estaba al nordeste.
  - Lo que asoma de la ciudad: cabezas de muros en manzanas, torres de la muralla, la parte alta del teatro, el borde del anfiteatro, las columnas del templo de Júpiter y las tumbas de la puerta de Herculano.
  - El hueco excavado junto al foro baja hasta la calle (rampa al este, paredes con puertas, escaleras de mano). Su estela `pom_hueco` es la más cercana al centro, así que los grafitos de 324 quedan dentro del hueco.
  - Campamento de los curadores de Tito: tiendas, mesa con tablillas, groma, tablón y carros.
  - El Sarno atascado, con una charca; el mar al suroeste; la colina de Estabias con villas medio enterradas.
  - Árboles muertos y cepas.
  - Colores de pómez y ceniza (`o.tint`) y sin briznas verdes en todo el mapa (`GR_URB`).
  - El mapa cuenta como `desert` (ni árboles verdes ni hierba) y queda fuera de los biomas de 222 (`bioOf` devuelve null): antes los biomas volvían a pintar hierba encima de la ceniza. Los grises tienen g < 0,93·r con margen, para que el sombreador no los tome por hierba.
- 14 estelas y 4 personajes (`QJ.h.pom`: escribano de los curadores, recogedora de pómez, viñadora de Nuceria, barquero de Surrento). Informe de la prueba: `pom80Report`.
- Correcciones:
  - Se apagan el extra de 109 (tejas y columnas sueltas, el Vesubio en el lado equivocado) y el de 315.
  - `pompeya_ceniza`: «a seis metros… y miles de personas» → «cuatro o seis metros; la mayoría huyó en las primeras horas».
  - `plinio_viejo`: frase de la muerte suavizada.
  - La fecha de la erupción (24 de agosto, o quizá otoño) tiene su propia estela; el hallazgo de 2018 se cuenta como nota de hoy.

## v462 (20/12) · Cumas y Bayas en el año 80 (465) y correcciones
- Nuevo módulo `465_cumas_80.js` (`?cum80=0` lo apaga). El mapa estaba tierra adentro; ahora tiene la geografía real comprimida (`cumShape`, sobre `sqMount`):
  - Mar al oeste y bahía al sureste.
  - Acrópolis de Cumas con dos terrazas y rampas: templos de Apolo y de Júpiter, y la pared de la galería de la Sibila con su `egxObj` «r3:sibila».
  - Ciudad baja amurallada: foro, Capitolio, templo del foro, casas y el anfiteatro fuera de la muralla.
  - Monte Grillo con las dos bocas del túnel de Cocceyo (no se recorre).
  - Cráter del Averno abierto al sur, con el lago y casas del antiguo arsenal; el canal hasta el Lucrino tiene un puente (`addPlat`).
  - Criaderos de ostras en el Lucrino y el dique de la Vía Herculánea.
  - Bayas: terrazas de las termas, la gran cúpula y el palacio arriba; villas y viveros en el mar.
  - Miseno, con la flota (`makeShip`).
- La llegada pasa al este (`o.arr`), por donde se viene de Neápolis y Puteoli.
- 16 estelas (la del Averno conserva el id `averno`) y 4 personajes (`QJ.h.cum`: ostrero, bañera, marinero de Miseno y guía de la gruta). Informe de la prueba: `cum80Report`.
- El bosque del Averno (125) no planta en caminos ni orillas (`cumSkip`). Suelo de tierra y sin briznas dentro de la muralla (`GR_URB`).
- Correcciones:
  - 109: el viaje decía «por la Vía Apia y la Domiciana», pero la Domiciana es del 95. Ahora: Vía Apia hasta Capua y Vía Campana hasta Puteoli.
  - Cumas fundada «hace casi ocho siglos» → «más de ocho».
  - Se apagan el extra de 109 (lago de 40 m dentro de otro mapa, cuatro cúpulas genéricas) y el de 315.
- Lo que no sale porque es posterior al 80: la Vía Domiciana y el Arco Felice, los «templos» de Venus, de Diana y del Averno (son termas del siglo II), las termas del foro.

## v461 (20/12) · Capua en el año 80 (464) y correcciones
- Nuevo módulo `464_capua_80.js` (`?cap80=0` lo apaga):
  - Ciudad en cuadrícula dentro de una muralla rectangular con cuatro puertas, en la llanura allanada a 12 m. La Via Appia la cruza de oeste a este y sale hacia Caudio; al sur, la calzada a Neápolis.
  - Foro con pórticos, el Capitolio (dedicado por Tiberio en el 26), la basílica y la curia.
  - Teatro y criptopórtico; las plazas Seplasia (puestos de perfumistas) y Albana; un taller de bronce.
  - Fuera de la muralla: el anfiteatro viejo, una escuela de gladiadores, tumbas en la Appia y el mausoleo de las Carceri Vecchie.
  - Caminos de la centuriación y granjas; el monte Tifata con el templo de Diana Tifatina.
  - 294 casas, 15 estelas y 4 personajes (`QJ.h.cap`: broncista, refugiada del Vesubio, colono, actor de atelanas). Informe de la prueba: `cap80Report`.
- Suelo de tierra dentro de la muralla (`I.tint`) y sin briznas: `GR_URB` es una lista nueva en 156 de rectángulos sin hierba en los destinos.
- Correcciones:
  - Había dos anfiteatros, dos foros y tres templos superpuestos (109, 315 y `rtemple`). Ahora queda una ciudad.
  - Se quita el arco «de la Vía Apia» de 315, que es de Adriano y posterior al 80.
  - El anfiteatro grande aún no existe (se acaba con Adriano y lo dedica Antonino Pío, CIL X 3832): solo se cuenta en una estela.
  - Estela de Espartaco: se quita la frase de los crucificados; se añade el juicio de Plutarco.
  - «Capua fue la ciudad más rica…»: ahora dice «según Livio».

## v460 (20/12) · El santuario de Diana en Nemi, año 80 (463) y correcciones
- Nuevo módulo `463_nemi_80.js` (`?nem80=0` lo apaga):
  - Terraza en la orilla norte del lago, con el gran muro de 20 nichos al fondo y pórticos dóricos al norte y al este.
  - Templo de Diana Nemorense orientado al lago, con su altar; un pequeño teatro, sin edificio de escena.
  - Termas y hospederías de los peregrinos; puestos de exvotos de barro junto a la entrada.
  - Boca del emisario en la orilla suroeste; embarcadero con barcas de pesca.
  - Camino de Aricia (clivus Virbii) y camino al borde del cráter hacia Roma.
  - 12 estelas y 4 personajes (`QJ.h.nem`). Informe de la prueba: `nem80Report`.
- Nemi usa relieve real (188). Para proteger la terraza:
  - se añaden solares con `bw:1`;
  - `SQ_PATH_FIX` (gancho nuevo en 012) corrige la altura del camino automático a la puerta;
  - los círculos que impiden que crezcan árboles (`nem80Foot`) quedan enteros dentro de la terraza, porque los solares también allanan el suelo a su punto más bajo.
- Correcciones:
  - Había dos templos de Diana: el `rtemple` de 093 en la orilla norte y el de 317 al suroeste, con una muralla inventada. Ahora queda uno.
  - Se quitan las 3 casas genéricas.

## v605 (03/01) — repaso de modelos en acuarela, tanda 2: mármol, suelo, gente de lejos y matas
Lo que fallaba no eran los modelos sino el pase final (515): todo lo claro al sol se quedaba en papel vacío. Cambios en `EAQ.mf`, para las dos acuarelas:
- **Fondo detrás de lo cercano** (`oc`): donde la profundidad salta, el pintor oscurece un poco lo de atrás. Separa columna blanca de muro blanco y toga blanca de suelo claro. Se apaga de 120 a 260 m.
- **Lo claro tiene tono** (`cla`): medias luces del mármol, sillares, estrías, pliegues y enlosado, con color de piedra. De noche no actúa.
- **El suelo, con veladura ocre** (`su`): la inclinación se saca de la profundidad en el centro exacto de tres puntos (con `dFdx` salían rayas, porque la profundidad viene a menor resolución).
- **Tinta**: más fina a partir de 10 m; donde se juntan muchas líneas, medio trazo; en lo verde, del color de la planta.
- Las motas de polvo de 342 se ocultan en acuarela (`ltaMotas`, 554): eran puntos negros flotando.
- Coste: 9 lecturas más por punto como mucho (6 de `oc`, 3 de `su`, estas solo en lo claro). **Sin medir en el mini-PC.**
- Queda: un punto negro fijo en una columna del Partenón; las flores a media distancia siguen algo cargadas.

## v604 (03/01) — repaso de modelos en acuarela, tanda 1: inscripciones y caras de los dioses
- **Las letras se leen.** `554_letras_en_acuarela.js` (los tres modos; prefijo `lta`; `?letras=0` lo quita). 003 apunta todo lienzo en el que se escribe; 554 pone a esos materiales opacidad 0,25 SIN transparencia, y ese valor llega en el canal alfa al pase final de 515, que repasa las letras a pincel con su color. Sirve para todas: estelas, bronces, *acta diurna*, carteles electorales, la lista de reyes de Abidos. En el dibujo normal no cambia nada. Lo que se añade a la escena se mira primero; el resto, a ratos de 0,6 ms.
- No incluye los cuadros sin letra ni los rótulos flotantes. A más de 7 m las letras pequeñas siguen sin leerse, como es lógico; desde 48 m no se repasan.
- **Las musas y los dioses con brillo propio tienen cara en acuarela.** La cabeza sencilla (541) copiaba el color del brillo pero no su fuerza, y salía en blanco. `cszBri`; la piel de `glowSkin` (005) y los halos de `divineFigure` (052) brillan menos en acuarela.
- `hilo.js` comprueba que la piedra se marca en acuarela y se desmarca en el dibujo normal.
- `confines.js` falló una vez en la revisión automática de v603 (Roma, el Tanagro): un suceso al azar salió justo al hablar con el guía. Era de la prueba, no del juego; ahora espera a que no haya cartel.
- **Siguiente tanda:** flores y matas junto a los altares (salen como un borrón de tinta), capiteles, y la gente vista de lejos.

## v603 (03/01) — la acuarela ligera, estilo de inicio
- `515_acuarela.js`: sin nada elegido, el juego empieza en **acuarela ligera** (antes, dibujo normal). Quien ya había elegido estilo lo conserva; a quien ya jugaba sin elegir se le avisa una vez. Se cambia en Menú › Ajustes › «Estilo de dibujo» (Tebas: al pie del Diario) o con `?estilo=normal|acuarela|ligera`. Sin WebGL2, o si falla, dibujo normal.
- Con ella entran también las figuras sencillas (536), que solo salen en acuarela.
- Medida anterior en el mini-PC (Acrópolis): normal 25,0, acuarelas 23,3 y 23,4 FPS. **Repetir**: la acuarela ha cambiado desde entonces.
- Visto en las fotos: en acuarela no se leen las letras de las estelas ni a 6 m (las del hilo, tampoco; en el diálogo sí).
- **Siguiente:** repasar los modelos por tandas para este estilo, empezando por las inscripciones, y preparar por adelantado el mapa del destino que marque el hilo.

## v602 (03/01) — el hilo principal: un gran objetivo por modo (medida 2)
- **553_hilo_grande.js** (motor, los tres modos), **553b** (Atenas y Roma), **553t** (Tebas). Prefijo `ghi`; `?hilo=0` lo quita. Estado: `state.ghi` {on, f (tramo), v (con quién se ha hablado), d (cuentas, Roma), c (lo que puedes ofrecer, Roma), s (tres líneas, Tebas), fin}.
- Llega una carta (o una noticia) al dar los primeros pasos: dos lecciones o un nudo del cordel. La guarda el paisano (Abdi en Tebas). Cinco tramos; el paso de ahora manda en el cuadro de arriba, la brújula y las misiones, y el cordel queda como actividad de al lado.
- **Atenas, «Qué le digo a mi ciudad»**: tu ciudad vota qué hacer con la paz del Rey y quiere voces, no opiniones. Una sola pregunta a cada persona (dos en Atenas, tres de cinco fuera), leer el papel con Tiribazo y convencer a dos de tres enviados, cada uno con su medidor. Tres propuestas, ninguna mala. Si fallas, se reabren las preguntas.
- **Roma, «La tabla que ardió»**: rehacer el bronce de tu ciudad. Hace falta un texto, un testigo y quien lo lleve; cada contacto da algo y necesita algo que tiene otro. Al final, «¿quién responde por ti?»: quien te debe o a quien debes; quien está en paz contigo no viene.
- **Tebas, «Que alguien lo diga»**: aprender a escribir la ofrenda (Najt), devolver un nombre (Jaemuaset), ver quién falta (Merire) y poner tu piedra en Abidos con tres líneas que han de ser verdad en tu partida. Es distinta de la piedra pequeña de Panejsy.
- Los tres acaban igual a propósito (medida 12): un objeto en el mundo con tu nombre, por tres razones distintas. Abre el regreso y sale en los epílogos.
- **No cierra nada que estuviera abierto**: «desbloquear» es que el tramo te paga el viaje y alguien te espera allí.
- Prueba: `hilo.js` (Atenas y Roma) y `tebas.js hilo`; van en GitHub. Sin traducir.
- **Siguiente (pedido por el usuario el 03/01):** preparar por adelantado el mapa del destino que marque el hilo (no todos: llenaría la memoria), poner la acuarela como modo de inicio con el dibujo normal en los ajustes, y repasar los modelos por tandas para ese estilo.

## v601 (03/01) — los cabos sueltos: cuevas, confines, esferas y personajes, unidos (medida 1)
- **552_cabos.js** (motor, los tres modos), **552b** (Atenas y Roma), **552t** (Tebas). Prefijo `cab`; `?cabos=0` lo quita. Estado: `state.cabos` {op, fin, sg, todo}. Lo encontrado no se guarda aquí: se lee de `state.cva.ob` y de los sueños, así que cuenta lo que ya se hubiera visto.
- Alguien tiene una pregunta («¿Hay algo que no sepas?»). Tres cosas repartidas ayudan a contestarla; cada una señala la siguiente. Al volver hay tres respuestas: dos valen, con finales distintos, y la tercera la desmiente algo que has visto. Después te manda a otra persona.
- Atenas: Prepirrón → Hegeso → Cefisodoro → Filoxeno (en Siracusa). Roma: Frontino → Hermeros → Valerio Flaco → Sarapión. Tebas: Abdi → Minmose → Userhat → Sennu. Filoxeno y Valerio Flaco preguntan casi lo mismo, a propósito (medida 12).
- También al revés: al encontrar una de esas cosas, la propia cueva dice a quién le importa. Sale en el Diario (Forastero), en las misiones, arriba y en la brújula si está en la misma región. Con Hermeros sube el trato de la balanza de favores.
- **Arreglo:** en Roma, las cuevas de Caco, los Escipiones y la Cloaca no tenían boca desde la v593 (buscaban lugares que no existen): no se podía entrar. Ahora tienen sitio fijo (pie del Aventino, pasada la Porta Capena y junto a la Curia). La prueba mira que todas las cuevas tengan boca.
- Prueba: `cabos.js` (Atenas y Roma) y `tebas.js cabos`; las dos van en GitHub. Sin traducir.

## v600 (02/01) — Tebas: la maat del barrio, tercer medidor

- Módulo `fuente/tebas/551t_maat.js` (`?maat=0` lo quita; prefijo `mtb`/`MTB`, estado en `state.maat`). No mide a una persona: mide si el barrio se sostiene (0-100; «torcido», «cojea», «se sostiene», «en su sitio» desde 75).
- Desde el segundo día, tres cosas fuera de su sitio cada mañana, con una pluma torcida encima. Doce casos y la vuelta de una promesa; algunos dependen de la estación (dique en la inundación, mojón y acequia fuera de ella). Se mira, se pregunta y se elige entre tres actos. Lo bien hecho cambia la escena.
- Cada noche baja 10, y 8 más por cosa sin arreglar. De viaje no se cuenta. No empieza a contar hasta que se abre el primer caso.
- Enlaces: el calendario de días malos (307t) cambia la respuesta del horno el día que no se enciende fuego; dar tu palabra al arpista obliga a volver al día siguiente; sin preguntar no se sabe qué nombre decir; dar pan gasta pan.
- Cuatro días enteros: «El nombre que queda», según lo que más se haya hecho. Sale en el Diario, en la cama, en la pantalla, en el arraigo y en el final (306t).
- Fuentes leídas: Libro de los Muertos 125 (Budge, Gutenberg 7145) y El campesino elocuente (Erman, trad. Blackman, 1927, archive.org). De Amenemope, solo los pasajes citados en la tesis de Kevin (1931); su fecha se discute, y el juego dice «copias posteriores». Vecinos y casos, inventados.
- `isFree` da por libre el interior de las casas (solo mira paredes): cuatro casos caían dentro. `mtbHueco` descarta las casas. Ojo con `oiHueco` y `findFree` para colocar cosas nuevas.
- Prueba nueva: `tebas.js maat` (sitios, se llega andando, reglas, promesa, nombre en 4 días, 0 de 40 al azar). Sin traducir.

## v599 (03/01) — Roma: la balanza de favores, prueba con tres personajes

- Módulo 551 (`?fav=0` lo quita). En vez de un porcentaje, una balanza junto al nombre: «le debes» a un lado, «te debe» al otro, con lo que se debe escrito debajo y el trato en cuatro grados.
- Lucio Fabio (cliente) y Hermeros (liberto), que ya existían, y Publio Satrio Cándido, senador inventado, en el Celio junto a Lucio Fabio.
- Reglas, de Séneca, Sobre los beneficios II 10 y IV 40 (leídos en la traducción de Stewart, Gutenberg 3794): pedir ata; devolver el mismo día no acerca; recordar lo que te deben enfría; dar a quien ya te debe mucho, también; aceptar que te devuelvan acerca.
- Un favor al día pedido y otro hecho con cada uno. El menú permite volver mañana temprano.
- Los favores se encadenan: Lucio Fabio enseña a presentarse ante Satrio; Hermeros da trabajo a Lucio Fabio; Satrio cena en casa de Hermeros; Hermeros pone el trigo del barrio de Satrio.
- Meta: que cada uno «responda por ti». Con juego perfecto, cuatro días.
- Diario: «A quién debes y quién te debe». Prueba nueva: `run.js "?modo=roma#debug" favores.js`, también en GitHub (controles de Roma).
- Sin traducir. Falta la opinión del usuario antes de extenderlo. Siguiente: la maat de Tebas, del día o del barrio, no de cada persona.

## v598 (02/01) — Atenas: el medidor de convencimiento, prueba con tres personajes

- Módulo 550 (`?conv=0` lo quita). Junto al nombre, el porcentaje de convencimiento (número, palabra y barra; raya en el 80). Solo en conversaciones con algo que discutir.
- Polícares de Quíos, sofista inventado (junto a la Stoa Pintada): que escribir un discurso sirve de algo. Le mueve el ingenio.
- Filocles de Acarnas, campesino inventado (junto a la Ceca): que entierre habas verdes en el barbecho. Le mueve el ejemplo que se toca.
- Teano, la sacerdotisa de Atenea Polias que ya existía: que acepte el huso de una lavandera. Le mueve la costumbre y la medida.
- Cuatro turnos de cuatro respuestas, con el porqué de cada subida o bajada. Empieza en 40. Al azar se gana una de cada cinco veces. Si no cede, hasta mañana.
- Una mentira por conversación que convence mucho: se puede confesar a tiempo (−18) o callar; al día siguiente la descubre (−45). Convencer no es tener razón.
- Al día siguiente se nota lo conseguido. Diario: «A quién convences», con lo que mueve y aleja a cada cual.
- Corregido: Teano se dibujaba como un hombre con barba (le faltaba `female`). Es la única.
- Prueba nueva: `run.js "?modo=atenas#debug" convencer.js`, también en GitHub (controles de Atenas).
- Sin traducir. Falta la opinión del usuario antes de extenderlo a más gente o de hacer los de Roma y Tebas.

## v597 (02/01) — Tebas: ocho portales de leyenda al aire libre

- **`fuente/tebas/550t_leyendas.js`** (`?ley8=0` los quita). Atenas tenía 43 leyendas y Roma unas 46; Tebas, dos (Sokar y Apofis, en cuevas). Ahora, diez. Cada una se juega de una manera que no está en los otros modos: **La leona que no sabe parar** (Mut; derramar cerveza roja), **La isla que se va** (Saww; subir a la loma que brilla), **Tres meses bajo el agua** (Jeni; leer burbujas), **Los tres destinos del príncipe** (Biblos; saltar, apartarse o correr), **El lago de los cuatro babuinos** (tumbas de los nobles; saltar brazos de fuego), **El lago doblado** (Menfis; cruzar bajo el agua que se dobla), **A la sombra de Horemajet** (Guiza; no salir mucho de la sombra), **El que nadie recuerda** (Mentuhotep; solo se acerca si no lo miras).
- Están abiertos desde el principio. El portal se crea al acercarse a 230 m de su lugar (prueba seis sitios). El Diario tiene «Portales rojos» con el lugar y la marca de cada uno. Lo inventado (olas, turnos, brazos que giran…) se dice en cada texto.
- `544t`: el cartel de entrada admite `aviso` propio (un cuento no es un libro del más allá). `luz` por leyenda: las hay de día.
- **Ojo:** las geometrías con `parameters` iguales se comparten (279, 393), y con ellas sus colores por vértice: seis cielos salían del color del primero. Con `new BufferGeometry().copy(…)` no se comparten.
- Las leyendas de los tres modos ya no llevan el rayo de luz de la puerta, el humo del hogar ni las dos lucernas sueltas de las casas (214).
- Dos esferas moradas de la v596 no se alcanzaban a pie (la cara del dios, entre los muros de Karnak; las puertas, al borde del mapa): movidas. Lo cazó la prueba de GitHub.
- Prueba nueva: `tebas.js leyendas` (portal, entrada, quieto se pierden tres vidas, se gana, se sale). Con un jugador automático a 9 m/s: se pueden ganar las ocho; las más difíciles, la leona y los babuinos.
- `letras.py` ya no borra las letras antes de haber bajado las nuevas.
- Sin traducir todavía al inglés y al catalán (como 544-549).

## v596 (02/01) — las esferas moradas: los misterios en los tres modos; y las lámparas vuelven a alumbrar

Petición: más esferas de sueño, sobre todo moradas, con cultos de misterio también en Roma y su equivalente en Egipto.

- **13 esferas nuevas** (`548_misterios.js`, motor común; `549_misterios_grecia_roma.js`; `fuente/tebas/549t_misterios.js`). Atenas: Eleusis, Samotracia, las tíades del Parnaso, los coribantes. Roma: la nave de Isis, la noche de Isis, Mitra (se avisa de que «se adelanta»: en el 80 casi nadie lo conoce), Atis y Baco (Villa de los Misterios); `r_eleusis` pasa a ser morada. Tebas: el grano de Osiris, el pilar dyed, la cara del dios y los nombres de las puertas. En Egipto no había iniciaciones para quien quisiera, y se dice.
- **Solo se abren de noche** (19:30-5:30). De día están apagadas, y se puede esperar al lado. En el Diario, «Los misterios» las lista con su sitio; con tres soñadas en un modo dice qué prometían allí (te inician / te llaman / no te inician). Lo soñado se guarda también en `nostos-misterios` para comparar entre modos. `?mis=0` lo apaga.
- **FALLO GRAVE ARREGLADO: desde la v436 (15/12) ninguna lámpara alumbraba nada en todo el juego** (antorcha, braseros, casas, cuevas, sueños). `lmpChain` (380) miraba la visibilidad de la propia luz, que es falsa mientras no está elegida: no se elegía nunca ninguna. Ahora mira la del padre. Además, en los sueños no corría el selector (548 lo llama en `epiTick`) y las luces de la escena van primero. Las cuevas (545) se habían ajustado a oscuras: sus luces bajan a la mitad. Los rendimientos medidos del 15/12 al 01/01 son sin esas luces: habría que volver a medir de noche.
- La lluvia y la nieve de la ciudad ya no caen dentro de los sueños.
- Fuentes: buscadas el 02/01 (solo resúmenes); las citas de autores antiguos, de memoria. Sin confirmar por búsqueda: el incendio del 80 no se menciona; las dos etapas de Samotracia, tampoco.
- Pendiente: traducir 548, 549 y 549t.

## v595 (02/01) — Los confines de Grecia y Roma: siete mapas para que cada cueva esté en su sitio
- **Siete mapas** (`545b_confines.js`, prefijo `cfn`, `?cfn=0` los quita), a los que se va con un guía que espera en un mapa de siempre:
  · Atenas: el Himeto sobre Vari (Sosicles, en el Laurión), la costa de los Cíclopes al pie del Etna (Lamisco, en Siracusa), el Pelión (Nicesípola, en Larisa).
  · Roma: Espelunca/Sperlonga (Tique, en Neápolis), el lago Fucino (Petila, en Saepinum), el valle del Tanagro/Pertosa (Trebio, en Paestum), Calpe (Himilcón, en Gades).
  Cada uno: 3-4 lugares con fuentes, gente con la que hablar, un objeto con dos salidas, su boca de cueva al pie de la pared y el viaje de vuelta. Diario: «Los confines».
- **Regiones perezosas**: no están en `ISLANDS` al cargar. `cfnPon0` las añade al final la primera vez que se viaja (red propia `cfn`), y `cfnMonta` levanta cada una al llegar (0,14-0,23 s aquí). La carga, las listas de viajes y las huellas no cambian. `state.cfn.b` guarda el puesto en que empezaban; `startGame` las levanta antes de recolocar una partida guardada allí.
- Cuevas de 546/547 con `...cfnBoca('cn_…')`: vari, polifemo, quiron, sperlonga, fucino, pertosa, estrecho. Ya no se entra a ellas desde los mapas vecinos.
- `cfnPared`: las paredes que dan la espalda al sol reciben luz rebotada (salían negras). Solo en estos mapas.
- **Arreglo antiguo** (533): al pasar al modo ligero a media partida, el mapa de manchas del suelo se dibujaba a la mitad en una esquina del lienzo grande: sombras de muros en sitios sin muros. Ahora el lienzo cambia de tamaño. Y no hay rocas sueltas en paredes de más de 48°.
- Pruebas: `herramientas/pruebas/confines.js` (los dos modos; también en GitHub, grupo «controles»). `objetos.js` da una segunda vuelta a lo que no contesta: en v594 falló «El estanque de las ostras» porque algo cerró el aviso entre verlo y pulsar la E.
- Sin comprobar: el mini-PC; las citas marcadas «de memoria». Visto de lejos en el navegador sin gráfica: rayas entre agua y tierra al mirar desde 150 m de alto en modo ligero, también en Neápolis (no es de esta versión).
- Del juego y no de la historia: los nombres y charlas de la gente, el secadero de Calpe, la altura del peñón (la mitad), la distancia de Vari al mar, el sitio exacto de la lava del 396 a.C., el hito de Polla más cerca de la cueva.

## v594 (02/01) — Los confines de Tebas: seis mapas para que las cuevas estén en su sitio
Seis cuevas salían desde una ciudad vecina porque su lugar no tenía mapa. Ahora lo tiene cada una (`fuente/tebas/322t_confines.js`, prefijo `cf`, objeto `CF`):
- **tb_cuchillo** (gruta de Pajet y tumbas de los gobernadores, Beni Hasan), **tb_sinai** (Serabit: meseta, templo de Hathor y pozos de turquesa), **tb_saww** (Uadi Gauasis: laguna, mar Rojo y altares de anclas), **tb_jeni** (Silsila: Nilo estrecho, Horemheb, capillas del Nilo y canteras en las dos orillas, con barqueros), **tb_afqa** (circo de roca, río que sale de la montaña y salto de agua) y **tb_sura** (Uadi Sura: lago seco, tinajas y la pared).
- **Cómo se va:** un guía en el mapa vecino (`CF_V`): Ajautef en Abidos, Panejesy en Menfis, Nebamón y Tefnajt en Tebas, Pahemnecher en Asuán, Ajirom en Biblos. El mismo guía espera allí para volver. El diario los apunta en «Los confines». No están en `VJ_PU`, para que Mindis no los venda.
- **Coste:** al cargar solo se registran regiones, cauces, allanamientos, lugares y guías. La malla, la gente y las estelas las hace `cfMonta` al llegar, detrás de la pantalla del viaje (0,2-0,5 s en la prueba), o al empezar si la partida se guardó allí.
- **Relieve:** `CF_H` da la altura a mano; `cfMonta` sube `RELIEF.slope` mientras construye para que haya paredes. Cada cueva toma su sitio de `CF_BOCA` con `cfBoca(id)`.
- **Licencias:** distancias muy acortadas; tumbas y gruta de Pajet juntas; tinajas de Abu Ballas llevadas a Uadi Sura; aldea de Afqa, piedra de la Señora y toda la gente, inventadas. Cada ficha lo dice. Varias citas son de memoria («citado de memoria» en la nota).
- Prueba nueva: `node herramientas/pruebas/tebas.js confines` (ida, todo alcanzable a pie, boca en su sitio, vuelta).
- **Pendiente:** en Grecia siguen lejos de su sitio Vari, Polifemo y Quirón; en Roma, Sperlonga, el Fucino, Pertosa y Calpe. Falta traducir los confines y las cuevas.

## v593 (01/01) — Las veinte cuevas de Tebas

- **Con esto están las 60 cuevas pedidas** (20 por modo; lista en `docs/cuevas_propuestas.md`). Mismo motor de la v592 (módulo 545), que ahora entra en el paquete de Tebas junto con el 336 (interiores). `?cva=0` las apaga.
- **Datos:** `fuente/tebas/545t_cuevas_uno.js` (Seti I, KV5, KV7, Nefertari, Ptah y Meretseger, Serapeo, Zoser, Jufu, Pajet, Serabit) y `546t_cuevas_dos.js` (Gauasis, Silsila, Abu Simbel, Akuyati, las dos cavernas de Hapy, Sokar, las doce cavernas, Osireion, Afqa, los nadadores). Cada una lleva hallazgos con su fuente, un sueño con fuentes propias (`TCV_SRC`), un sitio para ensayar y el cartel de lo que se sabe de su recorrido (real, en parte, inventado).
- **Función `tcv(D)`**: pone modo, letras jeroglíficas, ropa egipcia (`tebMira`) y las fuentes del sueño, y llama a `cva(D)`.
- **Piezas nuevas** solo para Tebas: pilares pintados con figuras, estatuas osiríacas, dioses sentados, el toro Apis, maromas, canopos, ushebtis, naos, esfinges, techo de estrellas, paneles de jeroglíficos, fayenza azul, la barca del sol, los nadadores y los dibujos sin terminar.
- **Dos leyendas nuevas** (`544t_puertas.js`): la arena de Sokar (dunas que barren el patio; el hueco está entre dos llamas) y Apofis (rodea la barca, avisa y cruza). Van dentro de su cueva. El patio de ensayo se llama aquí «El patio de Tot». No hay muerte ni sangre.
- **Lo que no es de verdad, dicho en cada cueva:** los contornos exactos (hay medidas y orden de salas, no planos calcados), los laberintos de Zoser, KV5, Serabit y Akuyati, y el recorrido entero de Hapy y de las doce cavernas. Varias bocas están lejos de su sitio real porque ese sitio no tiene mapa (Beni Hasan, Sinaí, mar Rojo, Silsila, Gilf Kebir): el rótulo lo dice.
- **Sin traducir** al catalán y al inglés: módulos 544 a 547 y los de Tebas.

## v592 (01/01) — Cuevas: el motor y las cuarenta de Grecia y Roma

- **Motor nuevo `545_cuevas.js`** (prefijo `cva`, `?cva=0` lo quita). Una cueva es una «habitación» de 204 (`room:'cva_<id>'`) en su sitio lejano: se construye al entrar (20-140 ms), 336 apaga la ciudad, y al salir se borra entera (`cvaLibera`). Mientras está dentro cambia `floorAt`, `resolve`, `isFree`, `drawMini` y `updateSky` y luego los devuelve. Sin cueva abierta, el gancho por imagen sale en la primera línea.
- Cómo se escribe una: salas `N`, galerías `T`, laberintos con semilla `red`, piezas `P`, hallazgos `O`, criaturas `B`, puertas de piedra con pregunta u ofrenda `G`, leyendas `ley`, ensayo `ens`, sueño `sue`. La ayuda completa está en la cabecera del módulo. `cvaCheck(id)` comprueba que se llega andando a todo.
- **Los datos van por modo (`CVA.A[modo]`)**: el modo se elige después de leer los módulos; un `if(MODE===…)` al cargar siempre ve «atenas».
- **`546` (Grecia, 20) y `547` (Roma, 20).** Cada una dice si sus salas son reales, conocidas en parte o inventadas (`r`), qué se sabe hoy (`sabe`) y de dónde sale (`fu`). De las reales hay medidas y salas, no el contorno exacto: lo dice la ficha.
- Las leyendas que viven en una cueva pasan dentro (`cvaMudaPortales` quita su portal de fuera; los premios las siguen contando): león, hidra, aves, Cerbero, catábasis, Equidna, Polifemo… y en Roma Caco, Cerbero, catábasis, Gerión y Escila. Se vuelve a la cueva, no a la calle.
- Ensayo: `LEG.ensayo`, ocho orbes con una criatura a elegir, despacio o en serio; no se apunta.
- Lámpara con aceite, hilo de Ariadna, plano que se dibuja (M), cuaderno de cuevas. Dentro no saltan incidentes de la ciudad (538) ni el consejo del pedagogo (092).
- El Lupercal de 204 ya no es una sala suelta: su puerta lleva a la cueva nueva (`puerta:'lup'`).
- Comprobado: las 40 con `cvaCheck`; por la puerta, en Nemea y el Averno: entrar, objeto, plano, ensayo, leyenda, sueño, vuelta a la cueva y salida. Textos sin traducir (545-547).

## v591 (01/01) — Prepirrón, el que fue andando a la India (modo Atenas)
- **Módulo nuevo `544_prepirron.js`** (prefijo `ppr`, `?ppr=0` lo quita). Personaje inventado y cómico junto al Altar de los Doce Dioses, con su cerda Galene. Guiño a Pirrón: en el 386 no han nacido ni él ni Alejandro, así que no los nombra (solo la nota de fuentes) y llama a los ascetas «gimnosocratitos».
- **Cinco misiones** (`PPR_L`, motor de 303 con `mode:'prepirron'`: no salen en el tablón) que dan +20 de afinidad cada una: el cuenco vacío, montar, disparar y no mentir, el arte de no hacer nada, el elefante repartido, la conferencia del que no asegura nada. Entra en la ficha de amistades (`FRIENDS.prepirron`, `misiones:1`; `friendMenu` lo manda a `pprMenu`).
- **Paso nuevo `quieto`**: n segundos de reloj sin andar ni girar la vista a menos de 9 m; al tercer fallo baja a 20 s. Se para con ventanas y con el cartel de nivel.
- Al acabar: frases, pasear con Galene (te sigue) y sentarse a no hacer nada (+1 sophía al día). El elefante de barro se queda en el Ágora desde la cuarta.
- Comprobado: las cinco misiones jugadas enteras por un robot hasta afinidad 100. Textos sin traducir (253, módulo 544).

## v590 (01/01) — La gente del campo trabaja también de cerca

- **543 nuevo** (`TDC`, `?tc=0`): los brazos del modelo de Blender siguen a los de la figura sencilla de 132, con el mismo ritmo y los mismos sonidos. El leñador coge el hacha con las dos manos; los canteros sujetan el cincel con la izquierda. Resinero, pajarero, apicultor, altar y granja, con el gesto general. El cazador sigue con su paso.
- El pastor recupera su cayado de cerca (`bpKind` lo quitaba). La vara de varear aceitunas y la horca de aventar apuntaban hacia atrás: ahora hacia delante, de cerca (`tdcGiro`) y de lejos (132).
- 132: el tronco del leñador y los canteros, a la distancia del golpe. 196: hacha y mazo se cogen por el extremo del mango.

## v589 (01/01) — Las cosas, en la mano

- **El fallo**: el cargador quita el punto de los nombres de hueso («hand.R» → «handR»), y 268 y 196 buscaban el nombre con punto: nada de lo que debía ir en la mano de las figuras de Blender aparecía.
- **268 `bpfHand(g,mesh,hueso,cae)`**: encuentra el hueso con o sin punto y coloca la pieza en los ejes de la persona (mirando a +z) con la postura actual; desde ahí va con la mano. `bpfTool('martillo'|'antorcha'|'rueca')`.
- Herrero: martillo con mango, yunque sobre tocón con el hierro al rojo, y golpea de verdad (`bpfGolpe`, al compás del sonido de 267). Hilandera del patio: rueca con su copo (lo que en el código era una vara). Niño del pedagogo: su tablilla.
- Boda: la antorcha va en la izquierda, que es la que levanta la animación, con llama; el resplandor sale de la punta. 267 añadía dos puntos de luz en cada imagen (dejaban rastro hasta el repaso de cada segundo): ahora parte de `VC.lpN`.
- **196, gente del campo** (leñador, cazador, pajarero, apicultor, canteros, granja): una copia de la herramienta va en la mano del modelo y la figura sencilla conserva la suya para cuando se ve de lejos; en la granja sigue saliendo solo en las faenas que la usan (`RUHC`).

## v588 (01/01) — Repaso de la v587: cinco correcciones

- **389/387**: al acercarse a alguien se apaga su cuerpo de piezas y se enciende el de Blender en la misma imagen, así que la *cuenta* de piezas escondidas no cambiaba y el cuerpo nuevo salía 1-3 imágenes en su sitio viejo (12 de 13 personas a más de 40 m). Ahora se compara *cuáles* están escondidas (0 de 13).
- **536**: para saber si alguien puede verse se usa el sitio de la persona, no el de su malla (viejo si estaba escondida), y su tamaño.
- **412, sombras guardadas**: lo que se para sigue pintándose con lo que se mueve hasta que se rehaga el mapa guardado. Antes su sombra podía faltar hasta un segundo; con las casas de 372, que ya no cambian en cada imagen, se habría notado más. Repintar el mapa al momento salía caro (7 veces por segundo en el Ágora).
- **336/542**: una multitud retirada mientras se está en un interior ya no vuelve al salir (`userData.retirado`; el fallo era anterior).
- **372**: el reparto también se rehace si cambia el alcance de la cámara.

## v587 (01/01) — Lo que gastaba de más: siete arreglos de rendimiento

Salen de la revisión del 31/12 (medida con el juego en marcha, solo procesador).

- **Memoria que crecía al viajar** (módulo nuevo `542_soltar_lo_retirado.js`): no eran los destinos, eran las multitudes. Cada día de fiesta se hace otra (014, 194, 151) y la anterior seguía apuntada en una docena de listas. Ahora se borra de todas 8 s después de retirarla, si sigue fuera. **Nunca borrar de esas listas algo solo por estar fuera de la escena**: el descarte (113) y la gente lejana (401) lo sacan y lo devuelven. `?sol=0`.
- **372, casas detalladas**: el reparto vale mientras la cámara no ande 3 m ni gire 7° (encuadre 11° más ancho). Antes se rehacía y se subía en cada imagen.
- **369 y 372**: lo que entra en la escena solo durante el dibujo se pone y se quita por el final (`escMete`, `escSaca`), sin buscarlo entre miles.
- **389/387**: lo escondido de cada persona no se recoloca; en cuanto se enciende, se pone al día en la misma imagen (`c.__ph`).
- **365**: en el nivel medio, los paseantes a más de 200 m deciden cada 12 imágenes, como en el bajo.
- **536 y 541**: el traje de la acuarela solo se pone a quien puede verse.
- **274**: las nubes de puntos se buscan a razón de 1 ms por imagen. **231**: sin casas cerca, el humo las busca cada 5 s.

## v586 (01/01) — Las caras de la acuarela: cabeza lisa con la cara pintada, para todas las personas
- **Qué fallaba** (retratos a 1,3 m, de frente y de tres cuartos, de los 14 tipos): de perfil, ojos, cejas y boca sobresalían como bultos; asomaban restos de la cara del modelo de debajo (segunda boca, párpados, triángulos en el cuello), barba y pelo de pico, canas blancas como papel, hoplita y legionario sin cara dibujada.
- **536**: la cabeza del modelo ya no se usa (salvo cascos). `fsnTesta` hace un óvalo liso con orejas, nariz, cuello, moño, pilos; pelo y barba son la misma superficie abultada (distancia al borde en color.g y color.b) y `fsCara` (sombreador) pinta ojos con párpado y brillo, cejas, mejillas, nariz, boca (con curva; se abre al hablar), ojeras en la gente mayor y cinta del pelo. Nada sobresale de perfil. Siguen el parpadeo, el habla y las cejas de los gestos (339).
- **541 (nuevo, csz)**: la misma cabeza en las **figuras de piezas** (009): todo Tebas, dioses, niños, actores y figurantes. De cerca se cambia solo al dibujar (piezas antiguas ocultas, materiales gemelos con luz por escalones); de lejos entra una cabeza con el color en los vértices en la copia de 341/389 (envuelve `ffParts`). En Tebas, raya de kohl. No cambian estatuas ni máscaras. `?cz=0` lo apaga; informe `cszReport()`.
- **269** `bp1Escenas`: las figuras de las escenas (268) hechas antes de cargar la versión de una malla se quedaban para siempre con el modelo de ~20 piezas (y sin figura sencilla); ahora pasan también, con su postura y lo que llevan en la mano.
- A más de ~3 m los trazos de la cara engordan y se quita el brillo del ojo (`lj` en `fsCara`): si no, el pincel de la acuarela se los comía.
- **Tebas** lleva ahora también 536 (sin tipos de Blender no hace nada más que prestar la cabeza).
- Colores: la luz por escalones aclara, así que 541 pasa cada color por `cszLin` (piel morena, morena).

## v585 (01/01) — Lo que se veía en español jugando en inglés o catalán
- **Traducidos unos 1.970 textos** a catalán e inglés (`69` a `75` en `fuente/i18n/`): sucesos del camino y del mercado, compañeros de viaje, vecinos, Pompeya, el tiempo, rutas de viaje, menú de Esc, primer cuarto de hora, gestos, periplo, rangos y pruebas del personaje, historias de las esferas, tesoros del este y hoja de la clase. También el nombre y el lema de los destinos (el cartel al entrar en la ciudad), la fecha, el tiempo que hace y las monedas de la cabecera.
- **501**: la duración y el camino se componían con trozos sueltos («a day de navegación»). Ahora son frases enteras con huecos (`viaDur`, `viaText`), y el catalán contrae («pels camins», «al riu»). En español cambia solo «tranquila» → «casi sin riesgo».
- **090**: el nombre del tiempo se escribe con mayúscula y `toLowerCase()` para traducirlo sin tocar la clave interna (`lluvia`, `tormenta`…).
- **Citas de Tebas revisadas** (sustituye a la nota de v584). Leídas en edición: la tumba de Pahery (Tylor y Griffith 1894), Chester Beatty I (Simpson), el decreto de Horemheb (Breasted, AR III 51-56). Por fuentes secundarias: EA 5634 y Libro de los muertos 6 y 125. Corregido: el decreto castigaba el robo de un barco con cortar la nariz y el destierro a Tharu, y las pieles con cien golpes (Breasted añade cinco heridas); el poema es la última estrofa. Sin poder leer: KUB XXI 38, que sigue con su aviso «de memoria» en 320t, igual que la bibliografía de 429t.
- Prueba en rojo de v584 (misiones-3 de Atenas): se colgó una vez hasta el límite de 30 min; relanzada sin cambiar nada, verde en 4 min. Causa no encontrada.
- Quedan muchos textos de Atenas y Roma sin traducir, sobre todo diálogos largos: `python3 herramientas/i18n_por_archivo.py` da la lista (052, 049, 050, 048 y las lecciones 415-416, los mayores).

## v584 (01/01) — Los sucesos de Tebas, con cartel de papiro
- **13 sucesos nuevos en la ciudad** (`fuente/tebas/539t_sucesos.js`): un ladrón, una mujer que pide pan, un vecino que pide grano prestado (lo devuelve a los tres días), una picadura de escorpión, una tormenta de arena, un fuego en un tejado, la leva para limpiar el canal, un banquete, un niño perdido, la oca de Amón, un poema de amor, hacer de testigo en la venta de un burro y un entierro. Dos o tres opciones cada uno, con su resultado y, en letra pequeña, lo que se sabe de verdad.
- **En el río**: una racha de viento, dos soldados que quieren quedarse el barco (decreto de Horemheb) y el vado con el ternero y el cocodrilo; uno por viaje. El hipopótamo, que era un aviso, el banco de arena y la sirga salen también en cartel.
- **El dibujo**: viñeta sobre papiro con cenefa de bloques, hecha con las mismas figuras de los muros (`tmFig`); quien juega va siempre de amarillo. Rótulo con jeroglíficos y su lectura. El cartel cuenta lo que cambia en la cesta, no monedas.
- **Cuándo salen**: el primero a los 4 minutos de paseo, luego cada 5-8, dos al día como mucho y sin repetir hasta verlos todos. Nunca en misiones, Historia, Modo Clase, recados, viajes, montura o fiestas del rey. `?ctl=0` los quita.
- El módulo común 538 entra en el paquete de Tebas. Traducido todo a catalán e inglés (`68_sucesos_tebas.txt`), y de paso « horas», que se quedaba en español en los carteles de Atenas y Roma.
- Las citas (Libro de los muertos 6 y 125, Pahery, Chester Beatty I, decreto de Horemheb, EA 5634) son resúmenes hechos de memoria: no se ha vuelto a abrir la edición.
- Pruebas: un suceso al azar para el juego entero hasta que se contesta. `vigilante.js` no lo contestaba y medía con el juego parado (suelo 0, ganchos 0, «obra»): comprobado abriendo un cartel a la fuerza. Ahora `vigilante.js` y `objetos.js` contestan los carteles, y `objetos.js` espera además al aviso de la E. El juego no cambia.

## v583 (01/01) — El cartel no se queda colgado, y el robot de misiones sabe contestarlo
- CI en rojo con v582 (misiones de Atenas): en los viajes salía un cartel al azar, el robot ponía `ui='play'` a la fuerza con `CTL.on` todavía activo, y los diálogos siguientes de la misión caían dentro del cartel. Jugando no se conoce ningún camino que lleve a eso.
- 043: si `ui` deja de ser `cartel` con el cartel abierto, se cierra solo (`ctlCierra`).
- `misiones.js`: contesta los carteles con la última opción; `--sucesos` provoca uno al empezar cada misión, para probarlo sin depender del azar.

## v582 (01/01) — Los sucesos paran el juego y salen en un cartel
Petición: que al saltar un suceso (bandidos, alguien que pide dinero…) se pare el juego y salga un cartel casi a pantalla completa con una imagen esquemática, la explicación y las opciones.
- `538_carteles_de_sucesos.js` (`CTL`, `ctl*`; el prefijo `crt` es de Creta): el cartel y el pincel. `ctlCon(escena, fn)` hace que lo que `fn` abra con `vmS`, `qjSay` o `jmDlg` (y lo que abran sus botones) salga en el cartel. Estado `ui==='cartel'`: el bucle (043) no simula ni dibuja, así que la hora se detiene y el procesador descansa. Teclas en 042 → `ctlTecla` (números, flechas, E, Esc = última opción). 0,45 s de espera para que la tecla con que andabas no elija. Con la tarjeta de nivel abierta, el cartel espera. Al elegir, el mismo cartel cuenta qué pasó, con lo ganado y lo perdido.
- `539_escenas_y_sucesos.js`: 26 escenas dibujadas con código (`CTL_E`). Atenas, como cerámica de figuras rojas; Roma, como mosaico en blanco y negro (teselas). Cada una con su rótulo en griego o latín.
- Pasan por el cartel: bandidos (095), ladrón de noche y carterista (091, 174), vecinos que llegan con algo (099), camino (211), viaje (332, 498), posadas (271), refugiados del Vesubio (437), piratas y encuentros del mar (106), primer rayo (090).
- Decisiones nuevas: a los bandidos se les paga, se les enseña una bolsa pequeña o se vuelve al cruce a esperar compañía (antes solo un aviso y menos monedas); al ladrón se le persigue, se grita o se le deja ir (antes la persecución empezaba sola); los vecinos cuentan lo que pasa si aceptas (antes, «Hecho.»).
- Sin tocar: conversaciones, oficios, Historia, encuentros en marcha (517). Tebas no tiene sucesos que abran ventana: no lleva los módulos. `?ctl=0` lo apaga. Traducción: `67_carteles.txt` (textos nuevos y los de 099); los de 211, 332 y 498 siguen en español.

## v581 (31/12) — La acuarela, rematada: atardeceres, viajes e interiores
Repaso con fotos de una docena de destinos, los interiores y las tres ciudades, que en la v580 casi no se habían mirado. En `515_acuarela.js` salvo lo indicado.
- **Con poca luz no se oscurece el papel** (`ga`): al amanecer, al atardecer o con lluvia, suelos y árboles salían casi negros bajo un cielo claro. Se calcula la luz que recibe un suelo llano (cielo + sol por su altura + exposición) y se aclara el dibujo hasta el tono de mediodía; de noche no actúa.
- **Atardecer** (`du`): cielo melocotón y malva, sombras violetas.
- **Sombras**: ya no hay negros; la sombra de un muro o de un callejón es gris violeta y deja ver el suelo.
- **Tinta en matas, juncos y viñas**: donde todo es borde se queda en un cuarto del trazo, y los tallos más finos que la línea no llevan línea por los dos lados (eran palos y erizos negros).
- **El «!» de los encargos** (009): signo más grande y contorno oscuro en los tres estilos; ahora deja profundidad (`AlwaysDepth`, se sigue viendo a través de todo) y la acuarela lo pinta y lo perfila en vez de tomarlo por cielo.
- **Brillo del agua y del bronce** al 12 % con la acuarela (036, `eaqS`): el Erídano a contraluz era una tira de papel en blanco. La franja pálida de la colina junto al camino era un arroyo, con el mismo fallo.
- **Fallo aparte, en los tres estilos (204):** el vano de la calle de las casas y del taller, visto desde dentro, daba a un vacío blanco. Ahora tiene dos hojas cerradas y dintel; se sale igual (andando hacia ella o con E).
- Sin medir en una tarjeta de verdad: son cuatro lecturas más por píxel en el pase final y nada en los otros.

## v580 (31/12) — La acuarela, repasada a fondo
Pedido: una mejora sustancial, porque «no se nota pulida una vez la pruebas durante un rato». Todo en `515_acuarela.js` salvo lo indicado. Los dos estilos (completa y ligera) comparten ahora los mismos pases: manchas (`mk`/`ml`), tinta (`mi`) y papel (`mf`).
- **El cielo se pintaba como si fuera suelo** cuando el nivel del equipo acorta la distancia de dibujo (se reconocía por «más de 2.600 m» y con 2.000 no llega): churretes verticales y casi todo blanco. Ahora se reconoce por la profundidad; aguada que se carga hacia lo alto, nubes de papel sin pintar, atardeceres rosados y **estrellas** de noche.
- **Lo que tiembla va pegado a la dirección en que se mira, no a la pantalla:** al girar la cabeza, la línea y las nubes ya no nadan.
- **Tinta:** se calcula en su pase y se sube borrosa y afilada (no en escalera), color sepia, más fina y clara a lo lejos. Suelo contra suelo (borde de camino, orilla) no lleva línea.
- **Manchas:** Kuwahara de ocho sectores redondos (la ligera, cuatro con pesos): fuera los cuadraditos. La completa usa también las texturas sencillas (`uLi`): el grano de cerca parecía una foto debajo.
- **Color:** sombras azules y violetas en vez de negras, con tope a lo lejos (**fallo 8 de la grabación: las manchas negras de las colinas**); verdes de tierra y no lima; los grises, con tinta neutra (quedaban en blanco); pigmento posado en los bordes y charcos secos en suelos y paredes lisas.
- **Noche:** papel azul menos saturado y cálido donde da la luz de una lámpara.
- **Desconchones** de las paredes, menos y más claros con la acuarela (036). **Leyendas** con acuarela, más luz (208); la variante «a oscuras» usa la paleta de noche (antes, gris y lavada). **Puntos sueltos** (polvo, hojas), redondos en los tres estilos. El «!» de los encargos se lee.
- **Fallo aparte (113, 319):** lo «tapado» (259) se creía aunque estuviera a tres metros: al llegar de un salto faltaban puestos enteros unos segundos. Ahora solo cuenta a más de 60 m.
- Caminos: donde el suelo hace un quiebro, el tramo se parte en cuatro (`quiebros`, 012).
- Visto con fotos en Atenas, Roma y Tebas, de día, al atardecer y de noche. La velocidad en una tarjeta de verdad está sin medir.

## v579 (31/12) — Los 15 fallos de la primera grabación en el PC potente
Pedido: corregir los 15 de la lista sacada de `capturas_nostos_atenas.html` (172 capturas, acuarela, nivel bajo).
- **1 · Sombras y llamadas.** (a) `sgdDyn` (412) daba por móviles cientos de piezas quietas (las que 387 deja a medio contar) y las repintaba en cada imagen: ahora compara sitio, forma y copias. Mégara 1.280 → 387; al salir de un portal 566 → 165. El salto a 1.250 llamadas de la grabación no se pudo repetir sin pantalla. (b) El ajuste automático de calidad (189) estaba muerto desde la v276: su contador había quedado dentro de un comentario. Vive otra vez, con dos medidas malas seguidas para bajar, 20 s de espera al empezar y veto de 3 min si un escalón recién subido no aguanta.
- **2 · Ventanas flotantes.** `VIS.win` (089) ponía la mitad a 5,6 m en casas de una planta y convivía con las de 503: ya no se ve si NOC está encendido, y la altura mira la casa.
- **3, 4, 13 · Lámina del Erídano, losa y tramo mal unido.** Los caminos se apoyan en la malla del terreno que se ve (`sueloMalla`, casillas de 5 m), en tramos de 2 m con punto central y la luz del terreno (`cintaSuelo`, `normSuelo`, 012). El Erídano llega hasta el río excavado.
- **5 · Leyendas de Heracles:** `herBosque` (250): robles o abetos, matas, hierba y lomas en vez de conos (jabalí, yeguas, cierva, Ladón, Cromión, Calidón y la Cólquide).
- **6 · Niños sin barba:** figura del joven (en Roma, la togada de los niños libres) y barba 1 = afeitado en 345.
- **7 · Deméter** sale del arroyo (`outsideSpot` mira `riverWater`). **9 · Caminos sin matas, hierba ni flores** (`enCamino`: `GATES_W` y las cintas de `drapeStrip`).
- **10, 11, 12 · Matas redondeadas** (231, 504), gorriones con cabeza, pico y cola (236), flores de cinco pétalos (122).
- **14 · `regionName()`** dentro de un interior da el nombre del interior, no «Tu casa».
- **15 · Tope de 30 y nivel del equipo.** El tope (396) pide dos medidas malas y se prueba a quitar a los 8, 15, 30 y 60 s. El nivel (274) se mide a los 25 s con la mediana y sin tope, y se repasa cada 90 s hasta tres veces: sube o baja un escalón; lo elegido a mano no se toca.
- **8 · Manchas negras en las colinas:** van con el repaso de la acuarela (v580).

## v578 (31/12) — Tebas también tiene modo ligero (sin sombras)
Pedido: apagar en Tebas las sombras del modo ligero (pendiente de la v577). La causa era más honda: `ACC` salía vacío de `000z_huecos.js`.
- **Los ajustes del equipo se leen en Tebas (`fuente/tebas/099t_ajustes.js`, ?aj=0):** modo ligero, nivel, tamaño y fuente del texto, contraste. `accApply`, `accSave`, `accGpuWeak`… se copian del 099 (línea «copiar» de `modulos.txt`). Con el modo ligero no hay sombras y funcionan 360, 362, 390, 399 y `UNA`. Mercado de la orilla, sin pantalla: 635 → 245 llamadas, 476 → 234 ms por imagen.
- **Edificios que faltaban al viajar en nivel bajo (fallo anterior):** 274 sacaba lo lejano de la escena una vez, y `cullTick` (113), que lo devuelve, no estaba en el paquete. Pasaba también antes en equipos lentos, porque 274 mide la velocidad a los 15 s y baja el nivel. Ahora `cullTick` se copia; en nivel alto no se saca nada, como siempre. Las pirámides de Menfis llevan `noCull`: se ven siempre.
- **La copia lejana de las figuras (341, `ffCorta`)** no conocía la ropa egipcia de la v555 ('kilt' y 'tir'): de lejos, el torso desnudo salía con una túnica blanca.
- Visto con fotos en ligero: mercado, Karnak, Deir el-Medina, la orilla oeste, Menfis, Abidos, Asuán, Nubia y Biblos. Tebas sigue sin menú de accesibilidad: los ajustes se cambian desde Atenas o Roma.

## v577 (31/12) — Salvar al procesador, tanda 2: ordenar el dibujo
Medido sin pantalla, nivel bajo, estación 0 de la prueba (Ágora) y Foro. Cada cambio con su interruptor; todos con `?nuevo=0`.
- **Las casillas fundidas ya no se deshacen (259, `instFundido`, ?ic=0).** Hacia el minuto y medio, `instBuild` agrupaba piezas que 341 ya tenía fundidas: las quitaba de su grupo, la casilla entera se deshacía y quedaba vetada un minuto. Ágora: 325 → 499 llamadas; ahora se queda en 306-334.
- **Punto 12 · Preguntar dónde está algo no es moverlo (374, `updateWorldMatrix`, ?wq=0).** `getWorldPosition` rehacía y marcaba como movido todo el grupo del padre: 2.489 matrices por imagen de un solo grupo (48 puestos). Los pies (228) ya no fuerzan la persona entera. Matrices del mundo rehechas por imagen: ~8.600 → ~2.800 en el Ágora, ~4.400 → ~2.500 en el Foro.
- **Puntos 13 y 14 · Menos depósitos (418, `MDWJ`, ?jd=0).** El color del material va en los vértices; «da sombra» no separa y «la recibe» solo con sombras encendidas. 49 → 22 depósitos en Atenas, 48 → 20 en Roma. Listas instanciadas con cero copias, fuera (358).
- **Puntos 9 y 11 · Una sola lista (362, `UNA`, ?un=0).** Sustituye el trabajo de 360, 362, 390 y 423 en cada imagen y deja fuera lo fundido o vacío. Ojo: 367 y 369 meten sus listas en la escena solo durante el dibujo (`unaNuevo` mira las últimas 400). Dibuja las mismas piezas que las cuatro capas (comparado pieza a pieza en 7 sitios y 12 giros). 0,9-1,6 ms menos por imagen en el contenedor.
- **Punto 10: no se ha tocado.** Las 57 capas de `uxTick` cuestan 0,08 ms en total; el resto es trabajo que ya va por turnos.
- **Corregido (311):** al llegar a un sitio y quedarse quieto, las columnas del Partenón podían seguir como bloques hasta andar 3 m.
- Prueba de rendimiento: fila «Tanda 2 del procesador (v577) apagada» (una lista y matrices).
- **Pendiente, sin tocar:** en Tebas `accApply` es una función vacía (099 no entra en su paquete): el modo ligero no apaga las sombras y con ellas se paran 360, 362, 390, 399 y `UNA`.

## v576 (31/12) — Grabadora de capturas, y la acuarela ya no enciende las sombras en el modo ligero
**Grabadora (537_grabadora.js).** Para buscar fallos visuales jugando: hace una foto cada 3, 5 o 10 s si la vista ha cambiado, y otra cuando nota algo raro (un tirón de más de 350 ms, una imagen casi lisa, los avisos de «Cazar fallos» de 220).
- Dónde: Esc › Partida › «Grabadora de capturas»; en Tebas, al pie del diario (J). F8 = foto con nota (con una ventana abierta, foto sin nota); Mayús+F8 = ráfaga de seis.
- Dos formas: la pestaña entera (getDisplayMedia, con permiso; se ven rótulos y ventanas) o solo el mundo en 3D (copia del lienzo). Si el permiso se niega o se corta, sigue con el mundo.
- Las fotos se guardan en IndexedDB (`nostos-grabadora`) y no salen del ordenador; tope de 20 MB, quitando primero las de rutina. Se para sola en la prueba de rendimiento. Se descarga `capturas_nostos_<modo>.html`.
- Para leerlo: `python3 -I herramientas/leer_capturas.py capturas.html carpeta` → fotos, `raras/`, hojas de contactos y `registro.txt`. Textos en 66_grabadora.txt.
**Sombras encendidas sin querer (informe 31).** `eaqLi` (515) llamaba a `aqApply` (189) también en el modo ligero. Con la acuarela guardada de otra partida, el nivel de partida de 189 se apuntaba con las sombras
puestas, y el primer cambio de estilo (también la comparación de los tres estilos y la prueba de rendimiento) las encendía. Con sombras se apagan solos 360 (parte), 362, 369 (descarte), 390, 399, 402 y 404.
Ahora 189 solo se llama si es él quien manda. **Los informes con la acuarela guardada anteriores a la v576 no sirven para comparar.**

## v575 (31/12) — La cronología de Roma, con sus fechas bien
019_biblioteca.js añadía « a.C.» a todas las fechas de la cronología: vale para la de Atenas (solo números), pero las de Roma ya llevan la era. Salía «509 a.C. a.C.» y «80 d.C. a.C.».
En Roma ya no se añade, el año 80 queda señalado como «ahora» y las quince fechas están traducidas (65_enlaces.txt).

## v574 (31/12) — Tebas entera en catalán e inglés: Nubia, Biblos y el Modo Clase
Traducidos 316t, 317t y 429t (unos 1.430 textos en 63_tebas.txt). El modo Tebas ya no tiene textos largos pendientes.
- **Palabras de enlace** (65_enlaces.txt): « de », « veces», « pasos», « sestercios», «de 3»… Van con sus espacios, entre comillas, y sirven a los tres modos («3 of 10» en vez de «3 de 10»).
- Etimologías del Modo Clase adaptadas a cada lengua: la clase de «adobe» pregunta por «tova» en catalán; «faraó» llega «fins al català»; en inglés, «Downing Street» en vez de «Moncloa».
- 317t: `BB_LET` guarda ya el nombre con artículo («una casa»), porque antes el texto era clave de un objeto y al traducirlo se rompía. 286t: `TEB_EST` tiene `ev` y `em` para mostrar la estación;
  `e` sigue siendo la clave. 295t: `'cama '.trim()` en `TV_COSAS`, porque i18n.py no toca una palabra suelta en minúscula tras `[`. i18n.py: `NO_ID`, palabras que siempre son texto (primer, segundo…).

## v573 (31/12) — Tebas en catalán e inglés: la vida, las fiestas, Menfis, Abidos, Asuán y el rey sin trono
Traducidos 302t, 309t-315t, 318t-321t y 151t: unos 2.800 textos en 63_tebas.txt. Quedan 316t (Nubia), 317t (Biblos) y 429t (Modo Clase).
- **Palabras sueltas**: `herramientas/i18n_por_archivo.py` se saltaba los literales de una sola palabra con mayúscula, así que «Irse», «Aceptar», «Misiones»… y los nombres
  de Tebas («Jaemuaset», «Panejsy») salían en español en todos los modos y no contaban como pendientes. Las 279 de la interfaz y nombres van en 64_palabras.txt; ahora la
  herramienta las lista, y también los textos con estilos dentro («px;»), que escondía igual. Lo que sigue saliendo (nombres latinos y griegos, estrellas, plantas, meses) está por repasar.
- Ojo: `idlike` (i18n.py) no traduce una palabra en minúscula tras `(`, `[` o `,`: por eso 313t escribe «' y medio'» y «'más alto'» enteros.
- 318t: el pronombre de «Solo una raya…» también reconoce «the …» en inglés.

## v572 (31/12) — Figuras sencillas para la acuarela
Con «Estilo de dibujo: acuarela» (y la ligera), las personas de Blender de Atenas y Roma se dibujan con formas de cuento: 536_figuras_sencillas.js.
- Geometría por tipo sacada de `BP1.low` (mismo esqueleto): cabeza ×1,28, ropa como envolvente lisa de su silueta (28×16), mangas propias, cara en la misma malla. ~3.600 triángulos de cerca y 460-890 de lejos (28 m en el nivel bajo). Se hace en trozos de 2 ms por imagen (`fsnObra`), 10-40 ms por tipo en el contenedor.
- El cambio de malla y material se hace solo mientras se dibuja (`fsnPon`/`fsnQuita` alrededor de renderer.render): 269, 279, 339, 346 y 357 siguen viendo la de siempre. 0,03-0,05 ms por imagen con 95-152 personas. 370 usa la misma figura (materiales con clave `|fs`; el número de variación va en `aG0.w`).
- Colores de la persona (ropa, piel, pelo, cenefa, afeitado) y cara propia (`uV`). Togado y senex: la toga va sin marcar en el modelo, se fuerza del hombro izquierdo a los pies. Hoplita y legionario conservan su malla (`FSN.ent`).
- Lo que se lleva en la cabeza crece con ella (`fsnCabeza`) y vuelve a su sitio al dejar la acuarela.
- Ajustes › «Personas en la acuarela» (clave `nostos-figuras`), `?fs=0`. Traducido. Las figuras planas de lejos (270/339) y las de piezas (leyendas, Tebas) no cambian.
- Ojo: `FS` ya lo usaban 066 y 238 (dentro de bloques); el objeto es `FSN`.

## v571 (31/12) — Salvar al procesador, tanda 1: el juego deja de trabajar cuando ya no queda nada por hacer

Petición: 20 propuestas para aligerar el procesador; esta es la primera tanda (1-8), la de menor riesgo. **Se ve y se juega igual.**
Medido en el contenedor, nivel bajo, sin moverse: los módulos por imagen pasan de 8,7 a 4,7 ms en el Ágora (a los 100 s) y de 8,7 a 4,9 ms en el Foro (110 s).
A los 160 s, en el Ágora, de 6,1 a 4,7. Durante el primer minuto y medio cuestan lo mismo que antes, a propósito: se está fundiendo la ciudad, y eso ahorra
dibujo. Es solo la parte de los módulos: no incluye el dibujo, que es para las tandas 2 y 3. Falta medirlo en el mini-PC.
- **1. Minimapa (020)**: una consulta de altura por punto y el terreno ya pintado se guarda (`MAPT`); al cambiar caminos o casas solo se repinta lo de
  encima. Primera vez 642 → 374 ms (Atenas), 606 → 218 (Roma); rehacerlo, 730 → 14 y 583 → 13. Misma imagen.
- **2. Laderas, casas y matorral (231, 013, 001)**: no se hornean en un archivo (podría quedarse viejo si se mueve una casa): se calculan con la mitad de
  cuentas. `isFree` mira primero los choques y aprovecha la altura que `floorAt` acaba de calcular (`FLT`): 70.000 puntos comparados, 0 distintos.
- **3. Relieve (460b)**: `sqMount` va directo a su región (`SQM`) en vez de pasar por 30 envolturas. Ganancia medida, casi nula (el motor ya las unía).
- **4 y 5. Módulos que duermen (392 `DRM`, `?rl=0`)**: 23 módulos con reloj propio corren una imagen de cada seis y reciben el tiempo acumulado; tres que solo
  dependen de la cámara, una de cada tres si estás quieto. En 268, las figuras a más de 200 m se miran una vez cada 16 imágenes.
- **6. Obras cuando no molestan (392 `CUH`, `?ch=0`)**: el cupo de las tareas de preparación era siempre de 5 ms y no se acababa nunca. Ahora 5 al llegar
  y mientras las obras avancen (`cuhHecho`: fundir ahorra dibujo, no conviene retrasarlo), 2,5 andando y 1,2 cuando llevan 6 s sin nada nuevo (hacia el minuto y medio en el Ágora); lo gastado de más se debe. La obra de 231, 2 ms si te mueves.
- **7. Picos troceados**: 292 (15 → 3 ms), 409 (10-17 → 3-4 ms, y si no hay nada que comprimir descansa 6 s), la búsqueda de paredes de 100 y la de laderas de 231.
- **8. Vigilante (535 + `herramientas/pruebas/vigilante.js`)**: en cada subida cuenta consultas de altura, llamadas de dibujo, módulos despiertos y objetos por
  imagen, y falla si pasan de su tope. Cuenta operaciones y no milisegundos, porque las máquinas de GitHub varían.
- Los apartados 1, 2, 3 y 7 no llevan interruptor: dan exactamente el mismo resultado que antes.

## v570 (31/12) — El Ágora y el Partenón, más ligeros: las casillas fundidas ya no se deshacen solas

Paso 4 del plan tras la prueba de rendimiento. Nivel bajo, 45 s después de llegar, contenedor sin pantalla (no el mini-PC): **Ágora 630 → 338-382 llamadas (según la gente)
de dibujo**. La meta de 250 no se alcanza en el Ágora: lo que queda es sobre todo gente (~150) y zonas fundidas (42). En el Partenón ya se cumplía.

- **Causa** (anterior a v569): el descarte (113, 319) saca de la escena los grupos tapados o lejanos, y `mg6Valid` (341) lo tomaba por «fuera» y
  deshacía la casilla entera; de 84 casillas quedaban 9-14 y todo volvía a dibujarse pieza a pieza. Ahora `mg6Fuera(g)` distingue «apartado» de
  «quitado»; si todos los grupos están apartados se aparta la casilla (`mg6Asoma`, lySet 16); lo que se oculta a ratos sale de su casilla
  (`mg6Aparta`) sin veto de un minuto. `?cd=0` = como antes.
- **Sitio de verdad de cada grupo** (`mg6Sitio`, `mg6Cerca`, 341 y 382): muchos grupos están en (0, 0) con coordenadas del mundo en las piezas; por su
  posición, el suelo y los puestos del Ágora iban a una casilla LEJANA (383, sin texturas ni cosas pequeñas) estando encima. Se usa el centro y el
  radio que mide 113. Lo de más de 120 m de radio no se funde de cerca.
- **Blanco quemado** (418, fallo anterior): al rehacer un depósito se copiaban en bytes (0-255) los colores que 410 ya había comprimido; postes y toldos
  salían blancos al cabo de un rato. `mdwCopia` los convierte.
- **534_lo_diminuto** (nuevo): `dimAdd(m)` + `dimTick`: botones, fíbulas y patas que miden menos de 1,1 px de radio no se dibujan (lySet 32, `?dm=0`).
  `qaUna`: los animales de Quaternius, de cinco mallas a una con el color en los vértices.
- Grecas de los templos con un solo material (265), piezas fundibles de hasta 6.500 vértices en el nivel bajo (368), mitad de humo a más de 90 m (013).

## v569 (30/12) — El parón del principio y el trabajo fijo de cada imagen (pasos 2 y 3 del informe 30)
- **El parón de 4,4 s** era `g4Build` (231): colores de las laderas, matorral, casas y suelo de una vez en la primera imagen de juego. Ahora son
  generadores (`G4.job`, `g4Obra(ms)`, gancho `231_obra`): 24 ms por imagen en la portada, 5 jugando, 12 en diálogos. `G4.built` se pone al
  terminar. `v21Houses`/`v21Court` (233) también, y se adelantan en la portada. `?g4j=0`: de golpe. Lo construido sale igual (mismos números).
- **El minimapa** calculaba su plano (medio millón de alturas) en una imagen: `mapBaseG`/`mapBaseJob` (020), primero un boceto (`~clave`) y luego
  el bueno a trozos; el plano grande (M) termina de una vez lo que falte. `p9Old` (345) también a trozos. `compEscena` (357b), sin la extensión de
  compilar en paralelo, pasa por la cola de 420 y no todo junto.
- **Cupo común de obras** (392, `CUP`): 20 tareas de mantenimiento con tope propio se repartían hasta ~15 ms por imagen a la vez. Jugando y fuera
  del nivel alto comparten 5 ms (2,5 mientras haya `G4.job`), por turno, y ninguna espera más de 24 imágenes. `?cu=0` lo apaga.
- Menos: `sueloTick` no vuelve a medir a quien no se ha movido; pétalos, mercado de 256, luces del fondo (424), figuras lejanas (341) con tope.
- Corrección del análisis anterior: con el juego asentado las consultas de altura del terreno casi no cuentan; eran de las obras del principio.
- Medido aquí con el procesador frenado 5 veces, trabajo de los ganchos por imagen (v568 → v569): Ágora recién llegado 77 → 44 ms y asentado
  40 → 22; Pnyx 100 → 45 y 23 → 15. Fundir tarda más imágenes en terminar (a cambio de no frenar), pero acaba
  igual (Ágora: 439 → 426 llamadas). En un equipo rápido y ya asentado no se gana: es el mismo trabajo, repartido. Falta medirlo en el mini-PC.

## v568 (30/12) — Tebas en catalán e inglés: dioses, esferas, calendario y cartas
- 564 textos más en `fuente/i18n/63_tebas.txt`: módulos 300t (escenas de los muros y altares), 301t (esferas de los mitos), 307t (días buenos y malos) y 308t (cartas). En inglés, la serpiente es «Apophis» en todas partes.
- Quedan por traducir de Tebas: 302t, 309t a 321t, 429t y restos de 151t, 295t, 296t, 527t y 900t.

## v567 (30/12) — Fluidez al moverse, sin parones al compilar y acuarela más fina
Con el informe 30 del mini-PC (nivel bajo, limitado por el procesador):
- **Parones** (buceo 4,5 s, Egina 5,4 s): módulo nuevo `357b_sin_esperar_a_la_grafica.js` (prefijo SVE, `?sve=0`). Lo que pide un sombreador que la tarjeta aún no ha terminado no se dibuja todavía, o sigue con el anterior; máximo 6 s. El cielo y el terreno esperan si no tienen ninguno. Necesita KHR_parallel_shader_compile. **Ojo**: tras cortar a three.js a mitad hay que poner `__version=-1` en las propiedades del material; si no, no vuelve a pedir el sombreador (todo negro). Para probarlo sin una tarjeta lenta: simular 1,2 s por programa parcheando `getProgramParameter`.
- `compEscena()` sustituye a los cuatro `renderer.compile(scene,camera)` (259, 274, 341, 394): lo hace la cola de 420. 402 (fotos de lejos) y 339 (hojas de figuras) esperan por turnos; 339 hace una postura por imagen y reutiliza la máscara.
- **Moverse**: el trabajo de golpe pasa a trozos por imagen: 531 (montar los hombros), 259 (repasos de toda la escena), 181 (horneado y repaso de materiales), 156 (hierba; escondida a más de 70 m de altura), 233 (árboles y rocas del principio). 002 `resolve` sin crear conjuntos (mismo resultado).
- **Lo que recorre three.js**: 362 aparta a la gente fuera de la vista (esfera por persona) y los grupos que 293 ya sabe tapados (`__oqh`). `?mr=0` lo apaga.
- **Gente**: en el nivel bajo, las figuras de piezas pasan a una sola malla desde 10 m (antes 22).
- **Acuarela** (515): la anchura de la línea se multiplicaba por la escala en vez de dividirse; a baja resolución salía casi el triple de gruesa y tapaba a la gente. Si un píxel ya es más ancho que el trazo pedido, se aclara la tinta.
- Medido a la vez con v566, misma máquina y nivel bajo: trabajo por imagen corriendo 64,9 → 57,4 ms y en Pegaso 61,3 → 46,9; peor imagen 980 → 389 y 971 → 542. Falta medirlo en el mini-PC. La meta de 250 llamadas en el Ágora **no** se ha alcanzado.

## v566 (30/12) — El suelo negro con manchas claras

Salió en otra foto del usuario, volando a 250 m durante la prueba de rendimiento. `x3Wet` (217) seca el suelo según las horas desde la última lluvia (`X3.wetH`). Si el reloj volvía atrás (la prueba cambia la hora; también al cargar otra partida), salía un número negativo, la humedad pasaba de 1 y el terreno se multiplicaba por casi cero: negro, con los charcos como manchas claras. Ahora, si la última lluvia queda en el futuro, el suelo se da por seco. No cambia los FPS: el sombreado hace el mismo trabajo.

## v565 (30/12) — Las rocas de la Acrópolis, la Prómacos y la Historia de Tebas en catalán e inglés

Los dos fallos gráficos salieron de la foto que mandó el usuario desde el mini-PC.

- **Tablones oscuros sobre el borde de la Acrópolis.** Eran los escarpes escaneados (233, `v21RockMesh`): asomaban por encima del borde y, desde arriba, se veían por detrás, que es la cara abierta. En nivel bajo, a más de 80 m, además se cambiaban por cajas torcidas (311). Ahora `v21Below` baja cada escarpe hasta el punto más alto del suelo que tiene alrededor (181 de 1.811 en Atenas), y la versión lejana de las rocas (`material.userData.roca`, puesto en 206) conserva su forma: `cb3Grid`, 117-214 triángulos. `?cb3g=0` vuelve a la caja.
- **La Atenea Prómacos perdía el cuerpo** a unos 60 m cuando el juego iba justo: 365 acorta la distancia de las figuras y la trama de 342 borraba su copia fundida. Las figuras a escala mayor de 1,5 ya no se desvanecen (la misma regla de 340).
- **Traducción de Tebas:** barrios y estelas (288t, 289t), la Historia entera (304t) y los encargos (305t, 306t): 991 textos más. **Falta:** dioses y esferas (300t, 301t), biblioteca (302t), 307t-311t, viajes (312t-317t), 318t-321t y Modo Clase (429t).
- **Medida del mini-PC (Acrópolis, un minuto):** normal 25,0; acuarela 23,3; acuarela ligera 23,4. Se hizo con dos pestañas de Nóstos abiertas: hay que repetirla con una.

## v564 (30/12) — Tebas: tres fallos que encontró GitHub en la v561

- **Jay, el cantero de las orejas** (318t), estaba dentro de una casa de Deir el-Medina y no se podía llegar a él: ahora trabaja fuera, junto a la puerta del pueblo.
- **La cuenta de los dieciocho recados** (305t, 306t) incluía la primera parte de «El rey sin trono»: el diario decía «18 de 19». Las historias sueltas llevan ahora `aparte:1`: siguen en el cesto, pero no cuentan. La prueba `tebas.js encargos` las aparta igual.

## v563 (30/12) — Tebas empieza a hablar catalán e inglés

`fuente/i18n/63_tebas.txt`: unos 1.100 textos de la portada, la época, el mapa, la vida diaria (295t), los oficios y primeros pasos (296t), las fiestas (297t), los objetos y escondites (527t), los diez personajes con lección y la gente de la calle (290t). También los letreros comunes que seguían en español (014 y 019: «más», días de fiesta, objetivo del forastero).

**Falta en Tebas:** barrios y estelas (288t, 289t), dioses y esferas (300t, 301t), biblioteca (302t), Historia y encargos (304t, 305t), viajes (312t-317t), v558-v561 (318t-321t) y Modo Clase (429t). El rótulo de la portada lo avisa en los dos idiomas.

## v562 (30/12) — Catalán e inglés de lo nuevo en los modos (v541 a v557)

`fuente/i18n/62_gameplay.txt`: 1.210 textos de los módulos 511-533 (ritmo, encuentros, retos, peligros, persecuciones, atajos, caminos con riesgo, pruebas estrella, objetos, mezclas, la llegada, el cordel, copias automáticas y créditos). No se traducen los rótulos del informe técnico.

- Herramienta nueva: `python3 herramientas/i18n_por_archivo.py` dice cuánto falta en cada módulo; con números de módulo, lista sus textos con la clave @.
- **Lo que falta es mucho más:** unos 3,8 millones de letras en todo el juego, de las que unas 560.000 son de Tebas. Casi todo es anterior a v541. Mientras tanto, sale en español.

## v561 (30/12) — Tebas: Opet y el Valle, de principio a fin (propuesta 19)

`fuente/tebas/321t_fiestas_de_principio_a_fin.js`; se guarda en `state.tv.fd` (por año de reinado) y las lámparas en `fd.lz`.

- **Opet:** por la mañana, tirar de la cuerda de la gran barca al ritmo del tambor (ocho tirones, sin fallo posible) y repartir el pan por cabezas; desde las 13 h, esperar ante la puerta de Luxor hasta que sale el rey (`fdRey`, un grupo que solo existe en ese momento).
- **El Valle:** de 8 a 14 h, cruzar con el dios desde el embarcadero de Karnak; desde las 18 h, junto a las tumbas de los nobles, cenar con una familia y encender una lámpara por alguien. Las de otros años siguen ahí. Se puede esperar al amanecer.
- La escena de las tumbas de noche es `tsNoche()` (la de la Historia), prestada: no toca `TSX.g`.
- Prueba nueva: `node herramientas/pruebas/tebas.js nuevos` (v559 a v561).

## v560 (30/12) — Tebas: El rey sin trono y Diez años después (propuestas 15 y 17)

`fuente/tebas/320t_el_rey_sin_trono.js`, con el motor de los encargos (303, 305t). `req` en un encargo: solo sale si se cumple.

- **El rey sin trono** (`rt_1` a `rt_5`): Uri, en la calle de los de fuera, es Urhi-Teshub, el rey de Hatti destronado. Cinco capítulos encadenados: quién es, dos versiones de su caída, el tratado, lo que vale un rey y un final que no se sabe. Las fuentes separan dato y ficción en cada capítulo.
- **Diez años después** (`dz`): epílogo en el año 40, al acabar la Historia. Mientras dura, el calendario dice año 40 (`calNow`). Incluye la lista de faltas del Museo Británico EA 5634, citada de memoria.
- Personas que solo están a veces: `apDef(...)`, con una condición; aparecen y se van solas (`apTick`).

## v559 (30/12) — Tebas: aprender a hablar (propuesta 2)

Módulo nuevo `fuente/tebas/319t_aprender_a_hablar.js`; se guarda en `state.tv.leng`.

- En lo que dice la gente **entre comillas** salen hasta tres palabras en egipcio (61 en `LK`). Se aprenden al acertarlas (se pulsan y se elige entre tres) o solas, a la cuarta vez que se oyen. En la calle, una por frase, y a veces una fórmula entera.
- Nunca en preguntas, instrucciones, lo narrado, la Historia, la lectura fácil ni el modo Clase, ni con Abdi. Fuera también en Nubia y en Biblos.
- Con cuatro palabras se puede decir algo a la gente: el adjetivo detrás y, si la palabra es femenina, con *-t*.
- Se quita en el diario, en «Tu vida» («Entenderlo todo»). Artículo «¿Cómo sonaba el egipcio?».
- Funciona sobre el texto ya traducido: cada palabra lleva sus formas en español, inglés y catalán.
- Técnica: `lkAplica()` corre justo antes de `twStart` (064), para que el texto que se escribe solo no lo pise.

## v558 (30/12) — Tebas: los que escuchan (propuestas 16 y 18)

Módulo nuevo `fuente/tebas/318t_los_que_escuchan.js`; se guarda en `state.tv.oi`.

- **La casa de Astarté y de Reshef**, en la calle de los de fuera, con Addaya, que la barre. Se puede dejar una piedra para el dios de la tierra de la que vienes (`OI_DIOS`, uno por origen; donde no se sabe el nombre, se dice).
- **Pasherden, un guardia *sherden***, ante Luxor: casco con cuernos y escudo redondo, sin armas. Da un guijarro de su playa para la capilla.
- **El Amón que responde a los pobres**, por fuera de Luxor: un velo que solo se abre en días de fiesta. Se le pide pan, justicia, salud o por los que están lejos, y responde quien está al lado.
- **La piedra con orejas**: se encarga a Jay, en el pueblo de los artesanos (dios, número de orejas y color), tarda dos días y se pone detrás de Karnak o junto al altar elegido. Queda en el mundo y se le puede hablar.
- **Los paños de Hathor**: se pinta uno sobre una pieza de lino y queda colgado.
- Artículo «Hablar con un dios sin pasar de la puerta». Las marcas de rascar los muros, solo en futuro.

## v557 (30/12) — Retoques de dibujo: contorno liso, hierbas sin tinta, casas de Tebas y texturas del modo ligero

- **Acuarela ligera, contorno** (`515`): la línea en pequeño se lee con cuatro muestras en rombo al subirla (11 lecturas por píxel en vez de 8). Los bordes ya no salen a escalones.
- **Hierbas sin tinta** (los dos estilos): `hierbaMat()` (`036`) pinta las briznas con las dos caras iguales (la de atrás salía negra también en el dibujo normal) y, con la acuarela puesta (`GFXU.uTi`), deja el canal alfa a 0; `515` borra la línea donde hay alfa 0. Lo usan `533` (matas), `531` y, con su propio sombreador, `156`. Los arbustos bajos siguen con contorno.
- **Copas** (`036`, `IMF_COPA`): menos trozos sueltos alrededor y el borde más claro, como hojas al trasluz.
- **Casas blancas de Tebas**: cal algo tostada (`289t`, mismas tiradas de azar) y un cielo menos azul en la luz de relleno (`533`, `IMF_PAL.tebas`). En sombra ya no salen grises.
- **`o5Shrink` (`259`)**: en r128 las texturas no tienen `userData` y la función fallaba siempre. Ahora lleva la cuenta en un `WeakMap` y, si alguien repinta un lienzo ya reducido, le devuelve el suyo. **Ojo:** el mundo principal casi no tiene texturas de más de 1024×1024 (una en Atenas), así que ahorra poco; puede contar en algún destino.

## v556 · Acuarela ligera (515) y comparación de estilos
- Tres estilos: `normal`, `acuarela` (la de la v539) y `ligera`. `eaqModo()`, `eaqPon(m)` (cambia sin guardar), `eaqSet(m)` (guarda y avisa), `?estilo=ligera`. También en Tebas: 515 entra en su paquete, y como allí no hay menú de Ajustes, los botones van al pie del diario (J).
- **Qué ahorra la ligera**: escena al 62 % (`EAQ.S`) con papel y tinta al 100 %; línea calculada en pequeño y afilada al subir (`EAQ.ri`); Kuwahara de 16 lecturas; paredes y suelo con una sola lectura borrosa (`GFXU.uLi`, 036), sin relieve, grava, grietas ni hojas recortadas; árboles de detalle al 60 % de distancia; sombra cada tres imágenes.
- El pase final de la ligera sale del texto del completo con sustituciones: si se cambia una línea de `EAQ.mf`, `eaqInit` avisa si alguna sustitución ya no encaja.
- **Comparar la fluidez de los tres estilos** (Ajustes o diario): cuatro vueltas alternas de 3 s por estilo donde se esté; el resultado queda en `eaqReport()`. La prueba de rendimiento larga lleva dos filas nuevas y anota el estilo.
- Medida sin tarjeta gráfica (solo compara trabajo de relleno), en una calle de Tebas: normal 504 ms, completa 660, ligera 298. Falta medirla en un equipo real.
- Diario de Tebas: la pista de las lecciones ponía una nota histórica donde iba el nombre de la persona.

## v555 · Una imagen más pareja (módulo 533; `?img6=0` lo apaga casi todo)
- **Causa de fondo**: three.js r128 no da `cameraPosition` a los materiales Lambert (valía 0,0,0). La bruma de la lejanía (273), el reflejo de los charcos y el contraluz de las hojas medían la distancia al centro del mapa: en Tebas y en los destinos el suelo salía velado de gris. Se añade a `ShaderLib.lambert` en 036.
- **Casas** (`imfPared`, 036): enlucido gastado con el adobe o el ladrillo a la vista, chorreones, zócalo pintado en algunas, suciedad al pie; en Tebas, ventanas altas y cabezas de viga. `userData.fa`: 1 enlucido, 2 zócalo, 3 casa de Tebas, 4 enlucido suelto.
- **Suelo** (`imfMapa`): mapa de pisadas de 256 m (calles, puertas, rodadas). `imfPie`: tierra acumulada al pie de casas y troncos. Los charcos solo salen en llano.
- **Árboles y matas**: copas de borde deshecho de cerca (`IMF_COPA`), troncos con raíz, `matojoGeo` para el monte bajo. `imfMatas`: matas, rocas y arbustos según la pendiente, en cinco pasos.
- **Gente de Tebas** (`tebRopa`, 290t; `egiGeo`/`pelucaMesh`, 009): faldellín con el torso desnudo, vestido de lino de tirantes, pelucas y collar ancho.
- **Luz** (`IMF_PAL`, `imfLuz`): una paleta por ciudad. **Fachadas** (`imfVida`): bancos, tinajas, leña, ropa tendida, escaleras, toldos y carros en una sola malla.
- `tu casa` (039) lleva también el enlucido gastado. `herramientas/pruebas/tebas.js`: la prueba del regreso vacía el cordel, porque los dieciocho encargos ya dan los ocho nudos que desde la v554 permiten volver.

## v554 · Las seis medidas del análisis: llegada, cordel, poda, imagen de cerca y prueba con gente (30/12)
El usuario pidió las seis («Hazlo todo»). Cuatro módulos nuevos, comunes a los tres modos (y en `fuente/tebas/modulos.txt`):
- **529 La llegada** (`?llg=0`): primeros minutos con una sola voz. Se llevan tu bolsa, corres, trepas a tres cajas, eliges qué hacer con quien la cogió y llegas a tu paisano, que te da un cordel con doce nudos y un objeto (palanca o cuerda) con un rincón señalado. Estado `state.lleg`. Prueba: `llgBot(true,'pan')`, `llgReport()`.
- **530 El cordel** (`?cor=0`): el hilo del modo libre, volver a casa. Cuatro cosas con tres nudos (saber, gente, hallazgos, hazañas); cada nudo trae la puerta de otra: una lección señala un rincón, ayudar da el objeto para abrirlo, lo encontrado lleva a alguien que enseña, y las hazañas traen más encargos. Ocho nudos permiten decidir el regreso (se suma a las doce lecciones; en Tebas, `TR_OK`). Un único paso siguiente arriba, en la brújula y con la G (`corSig`). Cuenta lo ya hecho en partidas viejas. Estado `state.cor`. Prueba: `corVer()`.
- **531 Imagen de cerca** (`?img5=0`): hombros naturales en las figuras sencillas (se corrige la geometría una vez al cargar), manchas, piedras y matas en los sitios principales, y muralla de Atenas con adobe y zócalo de piedra.
- **532 Prueba con gente** (solo con `?prueba=1`): registro de 20 minutos con tiempos, paradas, atascos, ventanas sin leer y fotogramas. Guía en `docs/prueba_con_gente.md`.
- Poda: fuera de la portada «Multijugador, aún no disponible» y el paso «Un jugador»; en Tebas los botones de jugar caben en pantallas de 800 px; la pastilla de metas, «Primeros pasos» y los avisos de adorno pasan al diario o al caduceo mientras hay cordel. No se ha borrado nada.
- Sombras: `normalBias` de 0,4 a 0,13 (003): los pies ya no parecen flotar.
- Visto y sin tocar: `259_optimizacion.js:112 o5Shrink` falla (en r128 las texturas no tienen `userData`), así que en el modo ligero las texturas grandes no se reducen.
- Textos nuevos solo en español.

## v550 (2026-12-30): tu cuerpo en tercera persona en Tebas
El arranque de Tebas (`900t`) no llamaba a `buildAvatar`, así que con V no se veía a nadie. Ahora se construye, y `528t_cuerpo.js` lo rehace cuando cambia `playerLook` (al cargar partida, al presentarte o al conseguir ropa de lino). Los objetos de la barra van en la mano también en tercera persona. No cambia nada en Atenas ni en Roma.

## v549 (2026-12-30): los objetos en Tebas (tanda 4 de los objetos)
Módulo propio `fuente/tebas/527t_objetos.js`. Prefijo `tob`, `state.hb`, `state.uso`, `state.abr`, `?uso=0`, `?abr=0`. El motor de 087, 201, 524 y 525 se copia función a función con las líneas `copiar:` de `modulos.txt`: si se cambia allí, cambia aquí; las tablas y los textos son propios.
- **Once objetos:** antorcha, odre, pan, bastón arrojadizo, paleta, udyat, espejo, sistro, sandalias, palanca y cuerda. Mindis da el odre y dos panes a los 14 s (y entonces sale la barra); los demás están en cestas con luz (`TOB_DA`). El amuleto y las sandalias del trueque también valen. R usa, 1-9 y rueda eligen, I o el botón de la barra abre el zurrón.
- **Diez escondites** (`ABR_T.tebas`), uno por cierre: cuerda, blancos, signo que falta, barro sellado, ojo vacío, sistro, espejo y placa, losa, tres braseros y barro. Cada hallazgo cuenta algo real; el escondite se dice inventado.
- **Inventado y dicho en el juego:** el espejo para llevar luz a una tumba (idea moderna sin pruebas), las sandalias contra el barro, que el udyat pare a un animal.
- Atenas y Roma ya tenían sus diez rincones desde v548.
- Pruebas: `tobReport()`, `abrVe(id)`. Los diez abiertos y recogidos con guion. Sin probar por una persona ni en el móvil. Solo castellano. La CI no cubre Tebas.

## v548 (2026-12-30): combinar y reaccionar (tanda 3 de los objetos)
Módulo nuevo `526_combinar_y_reaccionar.js` (Atenas y Roma). Prefijo `cmb`, objeto `CMB`, `state.cmb={r,d,dio,cur}`, `?cmb=0`.
- **Mezclar** (botón en el zurrón, `cmbMesa`): ocho mezclas de dos cosas (`CMB_R`): antorchas, tortas de miel, torta de cebada, agua con miel, corona, perfume, venda y paño mojado. Lo que no casa no se gasta. Las cantidades son inventadas; los usos llevan fuente.
- **Ingredientes:** hatillo en la bolsa (2 monedas); 16 matas de flores por modo (`cmbSitios`, rebrotan cada día); cuatro colmenas por modo (`CMB_CO`), que se ahúman con la antorcha.
- **La gente** acepta corona, comida, bebida o perfume (una vez al día cada persona) y responde con una pista de un rincón sin abrir, un ingrediente o una frase. Si usas algo cerca, se vuelve y lo comenta (`CMB_C`).
- **Los animales** comen; uno de cada 19 perros, cabras y ovejas cojea y se cura con la venda; los perros aúllan con la música; las aves huyen de la honda, el cayado y la antorcha.
- **Dos rincones más por modo** (entran en `ABR_T`, ahora diez): portero (`sello`: anillo, agua con miel o corona) y perro (`perro`: comida o música).
- **Corregido de v547:** «baleares» estaba sobre una calzada y «muros» la pisaba. Antes de poner algo en el suelo hay que mirar `roadDist(x,z)` además de `isFree`.
- Pruebas: `cmbReport()`, `cmbMezcla(a,b)`. Guiones con la señal y la R en los dos modos. Sin probar por una persona ni en el móvil. Solo castellano.

## v547 (2026-12-30): objetos que abren caminos (tanda 2 de los objetos)
Módulo nuevo `525_objetos_que_abren_caminos.js` (Atenas y Roma). Prefijo `abr`, objeto `ABR`, `state.abr={a:{abiertos},f:{hallazgos}}`, `?abr=0`.
- **Ocho rincones cerrados por modo** (`ABR_T`), cada uno con su manera de abrirse: `cuerda` (gancho, trepar y bajar), `zarza` (antorcha), `brasero` (tres a la vez, 45 s), `palanca` (al compás del balanceo), `fuego` (dos tragos del odre) y `honda` (tres blancos que sueltan una escala). Dentro, un hallazgo con su nota histórica. Los rincones son inventados y se dice; las notas llevan su fuente.
- **Objetos nuevos:** cuerda con gancho y palanca (se compran con la bolsa; la honda también). La cuerda es la misma que la mejora de 520: comprarla da también lo de trepar más alto.
- Las señales y la tecla R son las de 524 (`usoMira` ampliado). Con la honda, si se mira cerca de un blanco, la piedra sale con el tiro calculado.
- Lista «Rincones cerrados» en el menú de Retos, con «Señalar el más cercano».
- Se montan al acercarse a 140 m: la huella del mundo no cambia. `abrFuera` quita una pared llevándosela lejos (la rejilla de colisiones no sabe borrar). Los sitios se midieron estando cerca, porque las callejuelas se construyen al llegar.
- Prueba: `abrVe(id)`, `abrReport()`. Un guion abre los 16, entra y recoge el hallazgo. Sin probar por una persona ni en el móvil. Textos solo en castellano. Tebas, en la tanda 4.
- **Encontrado y sin tocar (anterior):** manchas negras en el cielo al mirar al norte desde la Acrópolis (salen también con `?abr=0`).

## v546 (2026-12-29): objetos que se usan (tanda 1 de los objetos)
Módulo nuevo `524_objetos_que_se_usan.js` (Atenas y Roma). Prefijo `uso`, objeto `USO`, `state.uso`, `?uso=0`. La tanda 6 de diversión (acción en la Historia) queda aplazada: la Historia se va a rehacer.
- **Señales de luz** donde sirve cada objeto (haz, halo e icono; seis como mucho, cuatro en equipos modestos). Lo que no llevas sale tenue y dice qué es. Ajustes: todas / solo lo que llevo / ninguna. Los sitios los reúne `usoMira()` cada 0,8 s.
- **R usa lo que toca** aunque no sea el objeto elegido; si se acaba de elegir otro a mano (4 s), manda ese. Botón `#usoP` (se puede tocar en el móvil). Lejos de su sitio, R enciende la columna de luz de 092 sobre el más cercano.
- **En la mano:** modelos para los 17 objetos que no tenían, y un gesto al usarlos (`usoGesto`: vierte, eleva, golpea, agita). Partículas propias (`usoFx`: agua, fuego, notas, flores, oro, polvo).
- **Usos nuevos:** altares con leña junto a los templos (arden hasta el día siguiente; encenderlos todos da premio), sombrero y capa que se ven puestos, cayado y siringa que traen el rebaño, lira en la plaza (la gente se para y mira), piedra de la honda que vuela y cae, copiar la inscripción (y leerla), torta que devuelve el aliento. Las opciones «★» de 298 se lanzan también con R.
- El zurrón dice para qué sirve lo que ya llevas.
- Los objetos y la antorcha van en la mano derecha (`arms[0]`); iban en la izquierda, que en Atenas queda bajo el manto y parecían flotar.
- **Fallo antiguo corregido (097):** Caronte y Cerbero se quedaban con el óbolo o la torta aunque todavía no te dejaran pasar.
- Pendiente (tandas 2 a 4): objetos que abren caminos, combinaciones, Tebas y escondites.
- De cerca, la figura de piezas se cambia por el modelo con huesos (186, `npbHold`): `usoHuesos/usoBrazo` levantan su brazo derecho, ponen el objeto o la antorcha en la palma y colocan el pétaso y la capa sobre su cabeza y hombros. Sin eso, a los pocos segundos los objetos flotaban y las prendas no se veían.

## v545 (2026-12-29): las pruebas estrella (tanda 5; propuesta 9 de diversión)
Módulo nuevo `523_pruebas_estrella.js` (común; también en el paquete de Tebas). Prefijo `esr`, objeto `ESR`, `state.esr`, `?esr=0`.
- **Una por modo, con tres niveles, rivales, puesto, medalla y marca.** El nivel siguiente se abre llegando 1.º o 2.º. Se empieza por quien la propone, por el menú de retos o, en Roma, por el sitio de las cárceres del Circo.
  - Atenas, *la carrera del apobátes* (Teógenes, en el Dípilon): el auriga conduce. Equilibrio con A y D, Espacio en la raya roja para saltar, A y D alternadas para correr, Espacio pasada la raya azul para subir, y el último trecho a pie hasta el pie del Eleusinion. Va por la Vía Panatenaica: `apoVia` busca el centro libre de la calle.
  - Roma, *cuadrigas en el Circo Máximo* (Félix): conducción libre, el carro se abre en las curvas, látigo con aliento de los caballos, naufragio si se roza la meta o el muro (los mozos lo enderezan). Se elige facción. Sustituye a la carrera de 175 (`circStart.vieja`), que vuelve con `?esr=0`.
  - Tebas, *la regata del Nilo* (Pentauret, en el puerto): Espacio al compás, timón, corriente hacia el norte, bancos de arena, paso entre postes. Es inventada, y el texto lo dice.
- **Cómo va:** `BOAT.on` con `ESR.E`; mueve `boatTick`, mira `esrCam` y `jump()` es la acción. Cada carro son 6 mallas (`esrFunde` une las piezas del GLB en una con color por vértice); cada barca, 3. Con persecuciones suaves o apagadas, rivales más lentos, zonas más anchas y sin equilibrio.
- **Prueba:** `esrBot(nivel, destreza)` corre una entera sin dibujar; `esrReport()`.
- Sin probar: que lo juegue una persona y medirlo en el mini-PC. Los textos no están traducidos.

## v544 · Caminos con riesgo en Roma y Tebas (tanda 4 de las 14 propuestas: más de la 1)

- **`522_caminos_con_riesgo.js`** (`cmr`, `CMR`, partida en `state.cmr`, `?cmr=0`). Dos caminos por modo (`CMR_T`), hermanos del sendero del Licabeto. Roma: «El barrio quemado» (Campo de Marte tras el incendio del 80) y «La orilla del Tíber». Tebas: «El almuerzo del cantero» (de la aldea al Valle) y «Los diques del oeste».
- Cada tramo tiene una manera segura y lenta y otra rápida con riesgo: `alto` (tablones, losas o diques con huecos / suelo que frena a la mitad), `isla`, `salta`, `caen`, `rueda`, `acequia`. Lo que se recoge está por el lado del riesgo.
- **No toca el terreno:** `cmrSitios` busca en el recorrido ventanas llanas, rectas y con sitio, y reparte los tramos; todo se pone al empezar y se quita al acabar (`cmrQuita`; las plataformas vuelven al número de antes).
- `cmrLimpia` quita las idas y vueltas que deja `rtoCamino` cuando un sitio intermedio está metido en un edificio. Los retos de 518 siguen usando el camino sin limpiar.
- Se empieza hablando con quien lo propone (junto al primer sitio de cada camino) o desde «Retos». «Corriendo» (reloj y medalla) o «A mi ritmo» (sin reloj ni golpes; con «Persecuciones: ninguna», siempre).
- El rótulo del barrio (`#zone`) no sale durante estas actividades: tapaba los avisos.
- Tebas no tiene vista en tercera persona: allí se corre en primera.
- **Fallo antiguo corregido (000 `slowLoop`):** las tareas lentas que no cabían en su turno se aplazaban 50 ms y perdían el orden; en un equipo lento algunas no llegaban a ejecutarse nunca (en Roma, con el navegador de pruebas: ni quien propone los caminos ni el corredor de los retos). Ahora conservan su turno.
- Prueba: `cmrBot(id,seguro)`, `cmrReport()`. Un bot termina los cuatro por las dos maneras. Sin probar por una persona; tiempos de medalla a ojo sobre los del bot; sin medir en el mini-PC. Textos nuevos solo en castellano.

## v543 · Por la ciudad (tanda 3 de las 14 propuestas: 2, 6 y 7)

- **`521_por_la_ciudad.js`** (`cdd` y `atj`, los tres modos, `?cdd=0`). Sale solo al andar entre casas (`cddCalles()`): «Aventura» cada 170-260 s de marcha (400-490 dentro de la Historia), «Viaje» cada 15-19 min, nunca en Clase.
  - `ladron`: carrera por un camino de 95-250 m, con obstáculos (los de los retos, `rtoPone`) y gente que cruza y te frena. Sustituye al ladrón de 174 cuando hay calles; si no, sale el de antes.
  - `lio`: te confunden con el ladrón. Dos perseguidores; a salvo en el altar (Atenas), la estatua del emperador (Roma) o el puesto de los medyai (Tebas). Truco nuevo `voces`.
  - `corona` (de noche): dejar una corona en una puerta. Lo que ven los que vigilan se pinta en el suelo y lo cortan los muros (`cddCono`); correr se oye a 9 m; piedrecitas y sandalias fuera. A la tercera, se acaba.
  - `sigue` (de día): seguir a alguien sin que te vea. Al pararse él, hay que quedarse quieto.
  - Con «Persecuciones: ninguna» no salen `ladron` ni `lio`.
- **Atajos** (`state.atj`, hasta 12): al salir bien, alguien te deja cruzar de patio en patio (45-95 m). Puerta con lámpara en cada punta; `E` para cruzar y `4` en plena actividad (en `lio`, cruzar es librarse). Se buscan solos cerca (`atjBusca`). Medido antes: las manzanas de las tres ciudades son abiertas, y cruzar una sola casa no ahorra nada; por eso cruzan varias.
- `enmSitio` (517) prueba hasta seis sitios en vez de rendirse con el primero.
- Probado con un bot: las cuatro pruebas en `atenas`, `roma` y `tebas`, saliendo bien y saliendo mal. **Sin probar por una persona**; dificultad a ojo; sin medir en el mini-PC. Textos nuevos solo en castellano.

## v542 · Peligros del camino y mejoras (tanda 2 de las 14 propuestas: 5, 8, 11 y 13)

- **`519_peligros_del_camino.js`** (`pel`, los tres modos, `?pel=0`). Salen solos al andar por el campo: en «Aventura» cada 210-320 s de marcha (el doble dentro de la Historia), en «Viaje» cada 15-20 min, nunca en Clase.
  - Animales: `perros`, `embiste` (jabalí o toro), `lobos` (noche, Atenas y Roma), `hipo` (orilla del Nilo). Si alcanzan: caída, 1,7 s aturdido y una moneda menos. Con «Persecuciones: suaves», más lentos y sin perder nada; con «ninguna», no salen.
  - Tiempo: `abrigo` (tormenta, nieve, ceniza cerca del Vesubio, arena en la orilla oeste de Tebas) y `crecida` (Tebas, en ajet): llegar a un refugio o a lo alto con el tiempo contado. Llegar tarde = 45 s más despacio (en la crecida, te recoge una barca).
  - **Saber da ventaja:** siete trucos con su fuente (`sentarse`, `pan`, `tumbarse`, `trapo`, `fuego`, `orilla`, `tapar`) en `state.enm.t`. Quien no lo sabe elige entre dos; quien lo sabe ve solo el bueno. También los cuenta la gente de los encuentros.
  - Prueba: `pelLanza(tipo,{pide:'ceniza'})`, `pelReport()`. Partida: `state.pel`.
- **`520_mejoras.js`** (`mej`, `?mej=0`): sandalias que agarran (2 retos con plata), cuerda (6 encuentros; trepar hasta 3,8 m), manto (1 refugio) y cayado (3 animales). Página «Tu equipo» en el menú de Retos. Manto y cayado son los mismos del zurrón (097). **En Tebas ya se puede trepar** (hasta 2,4 m; con cuerda, 3,8). `mejDa(id)`, `mejReport()`, `state.mej`.
- La tarjeta de subida de nivel (076) y el aviso del primer rayo (090) esperan a que acabe la persecución o el reto.
- Los encuentros (517) aceptan terreno con algo más de cuesta: en las laderas del Ática casi nunca encontraban sitio.
- Probado con un bot (`atenas`, `roma`, `tebas`): cada peligro, sin hacer nada (te alcanzan), huyendo y con el truco. **Sin probar por una persona**, ni medida la fluidez en el mini-PC. La dificultad es a ojo.
- Textos nuevos solo en castellano.

## v541 · Diversión, tanda 1: dos ritmos, encuentros en marcha y retos

- **516 `dos_ritmos_y_accion`** (los tres modos): «Aventura» o «Viaje» en la portada y en Ajustes (`state.rtm`), ajuste «Persecuciones» (`acxCaza()`: si/suave/no) y las piezas comunes de acción: `acxRuta` (camino por las calles, A* a trozos), `acxAnda`, `acxHud`, `ACX.act` (una actividad a la vez). `?acx=0`.
- **517 `encuentros_en_marcha`** (los tres modos): seis encuentros de medio minuto sin ventanas (empuja, arrea, corre, recoge, viento, aro). `enmLanza(tipo)`, `enmReport()`, `?enm=0`.
- **Corregido (fallo de la v538):** en Roma, 514 llegaba a poner el arroyo del Licabeto y luego fallaba: `MODE` vale «atenas» mientras se carga el código. Ahora se mira al construir. Regla para módulos nuevos: nada de `MODE` en el nivel superior.
- **518 `ritmo_y_retos`** (los tres modos): el ritmo (encadenar saltos y bajadas: hasta +18 %) en todas partes salvo en el sendero, que tiene el suyo; y cinco retos por modo (`RTO_T`), con obstáculos que se ponen y se quitan, huellas doradas, corona o medalla y tu sombra. `rtoGo(id)`, `rtoBot(id)`, `rtoReport()`, `?rto=0`, `?rit=0`. Los tiempos salen de los metros (`rtoV`): hay que ajustarlos cuando los juegue una persona.
- **Puentes de Roma (026 `bridge`), fallo antiguo:** entre el tablero y el primer peldaño quedaba un hueco de un metro, y por el lado de la isla no había peldaños: no se cruzaban andando. Ahora los peldaños empiezan pegados al tablero y bajan hasta el suelo. Cruzados andando y corriendo en los dos sentidos: Fabricio, Cestio, Emilio, z=120, Sublicio y el de Nerón. **Encontrado y sin tocar:** el de Agripa (z=-250) está empotrado en una ladera, con el tablero a 27 m, y el Sublicio también queda a 27 m por su lado este.
- Comprobado con un corredor automático (reloj simulado, `tryMove` del juego): los 15 retos llegan a la meta. `acxRuta` mira cada 0,75 m, no pisa bajo -1,05 m y `acxRecta` prueba el sitio exacto.

## v540 — El Iliso entero y la ceniza de Pompeya
- **Iliso (052, `ilisoNace`)**: el trazado empezaba detrás de una loma de unos 25 m y `addRiver` cortaba allí el agua. Ahora nace al pie de la loma y corre junto al Liceo y el Olimpieion hasta el mar; más estrecho (3,6 m) y poco hondo, como dice su estela. Al sur del Olimpieion el trazado se metía dentro de la muralla: ahora la rodea por fuera (`outsideWalls`); la estela se queda donde estaba.
- **Pompeya**: los montones de ceniza salían verdes porque 477 (Clitumno) usaba la clave `ash` de `OSTC` para el verde de los fresnos y pisaba el gris de 466. Los fresnos usan ahora `frax`. `OSTC` es una sola lista para todas las ciudades: antes de añadir una clave, buscarla.

## v539 — Estilo de dibujo en prueba: cuaderno en acuarela con contorno firme (515)
- Pedido tras ver cinco estilos en imágenes fijas: la acuarela, con los contornos del estilo de tinta. Atenas y Roma con sus destinos; Tebas aún no. Apagado de fábrica.
- Menú › Ajustes › «Estilo de dibujo (prueba)» (se recuerda en `nostos-estilo`), `?estilo=acuarela`, `?estilo=no`. Objeto `EAQ`, `eaqSet(bool)`, `eaqReport()`.
- Dos pases sobre la escena ya dibujada: Kuwahara a media resolución y, encima, aguada + papel + tinta sacada de la profundidad (segunda diferencia de 1/z). Las manchas van pegadas al mundo.
- Ganchos: 400 (dentro de `renderer.render`; usa la resolución reducida de `ESN.s`) y 086 (`gfxRender` cede el paso: con la acuarela no hay «Iluminación realzada» ni desenfoque del modo foto).
- El fondo lejano (404) sigue funcionando: escribe su profundidad y la línea la aprovecha. Lo transparente (agua, humo) no tiene profundidad y sale sin línea.
- Sin probar: rendimiento en un equipo real. Los programas del navegador de pruebas no sirven para medirlo.

## v538 · El sendero del Licabeto: el primer camino de aventura (modo Atenas, prototipo)

- Módulo nuevo `514_sendero_del_licabeto.js` (prefijo `lkb`, objeto `LKB`, partida en `state.lkb`, `?lkb=0` lo apaga). 1.250 m de la puerta este a un mirador del Licabeto. Referencia: el *Hércules* de PlayStation; un peligro por tramo y siempre avisado.
- Tramos: muretes y tronco → vado con piedras (arroyo nuevo, `LKB_RIO`) → perros del rebaño → piedras que ruedan → desprendimiento → dos atajos en los recodos y un barranco → última cuesta con todo mezclado → mirador. Cada obstáculo tiene una vuelta lenta y segura.
- **Ritmo** (`S.R`, 0-1): correr sin tropezar y saltar limpio da hasta un 25 % más de velocidad (capa de `v2Spd`). En el sendero no se gasta aguante (`AGL.st=1`). Monte a través, cuesta arriba, ×0,42.
- **Perros** (`LKB.dg`, estados guarda/avisa/caza/pan/come/calma): corren a 11,7 m/s y aprietan si te alejas (14,2). Se libra uno corriendo hasta el pie del monte, subiéndose a una peña, tirando el pan (tecla 2) o sentándose (tecla 1), como Odiseo ante los perros de Eumeo.
- Dos maneras: «corriendo» (reloj, corona de oro ≤ 2:05, de plata ≤ 2:50, y sombra de tu mejor subida) y «a tu ritmo» (ni perros detrás ni piedras que tiren).
- Se empieza hablando con Licas junto a la puerta este, con el encargo «El pan de Mosco» del tablón (`lkb_sendero`) o desde el menú (Tab → «Sendero del Licabeto», que te lleva allí).
- Terreno: el último paso de `bwSteps` pone `LKB.flat` y desde entonces `terrainH` lleva el rellano (`lkbH`); así no cambia el orden de `R()`. La malla cercana baja bajo el sendero y encima va una tira propia. `roadDist` cuenta el sendero como camino (hierba y matas) y `rkCliffs` no le pone rocas encima.
- Mientras corres no saltan los encuentros del camino (211) ni la pregunta del pedagogo (092).
- El robot de misiones (`misiones.js`) sube el sendero entero para completar el encargo (paso `lkb`).
- Pruebas: `lkbBot('corre'|'sienta'|'pan'|'torpe', suave)` lo recorre solo; `lkbReport()`.
- Visto y no tocado: el Iliso (052) se dibuja solo en su tramo alto; `addRiver` lo corta hacia (869, -465) y no llega al Liceo.
- Textos nuevos sin traducir.

## v537 · Tebas: lecciones para clase
- **Nuevo `fuente/tebas/429t_clase.js`:** 25 lecciones del modo Clase (5 de Historia, 5 de Mitología, 4 de Política, 5 de Cultura, 6 de Etimologías), en lugares que ya existían (Tebas, Menfis, Abidos, Asuán, Nubia, Biblos), con personas inventadas de la época. Lo posterior al 1250 a.C. solo lo dice la Narración. Las fuentes que no se consultaron para esto llevan «citado de memoria». Va numerado 429 porque necesita 414 y 428 cargados. Todo lo anterior a `//FICHAS-FIN` lo lee también `herramientas/fichas_clase.js`: ahí solo pueden ir llamadas a `clsAdd`.
- **Motor común:** 162, 414 y 428 entran en Tebas (`modulos.txt`). La época sale de `CLS_EP` y `clsHere` compara con `MODE`. El informe y el panel conocen Tebas; `151t_informe.js` trae su `dzReport`/`dzDownload`.
- **Arreglo en los tres modos:** durante la cinemática de una lección se oculta la interfaz (asomaban el minimapa y el recuadro de objetivos).
- **Decisiones que quedan para el usuario:** quitar «en construcción» y si Clase debe saltarse el candado. **Pendiente en Tebas:** traducciones.
- Prueba: `node herramientas/pruebas/tebas.js clase`.

## v536 · Tebas, fase 6: Biblos (último viaje)

- `317t_biblos.js` (nuevo): región `tb_biblos`. Ciudad amurallada en un cabo, con el templo de la Señora y sus cuatro colosos (Montet), el patio de los obeliscos, la fuente, los pozos de los reyes, el palacio y la estela de Ramsés II; dos playas, el bosque de cedros arriba y el río rojo al sur.
- **Relieve propio:** la rama `tb_biblos` de `sqMount` (costa en `bbCosta`). El camino al bosque (`BB_CAM`) toma la altura de la ladera en `bbRelieve`.
- **Mar propio:** el modo Tebas no tiene plano de mar (`SEA` es null); lo pone `bbAgua`, solo al oeste de Biblos. La bruma allí es azulada (añadido a `updateSky`).
- **Viaje:** con Yanhamu, desde Menfis (`mfSirio`, `bbPatron`), pagando ocho deben o ayudando en la proa (`BB_MAR`, tres decisiones). No usa el juego del río. Quien nació en Biblos no paga.
- **Lo que se hace:** leer con un alfabeto y escribir tu nombre (`bbLetras`, `bbNombreL`), las cartas de Rib-Hadda (`bbCartas`), elegir, talar y bajar un cedro (`bbCedro`), plantar una piedra (`bbPiedra`), cajas de cedro (`bbTienda`), y tu casa y tu hermana si vienes de Biblos (`bbHermana`; si no, otra familia que espera). Abdi, en Tebas, quiere saberlo todo.
- Cuatro personas nuevas: 36 lecciones. Datos en `mfz()`: `bbV, bbLet, bbRib, bbCed, bbM, bbPie, bbCasa, bbCaj, bbAb`.
- Faltan las lecciones para Clase y las traducciones.

## v535 · Tebas, fase 6: Nubia

- `316t_nubia.js` (nuevo): región `tb_nubia`. En la orilla del este, el muelle, la aldea, la fortaleza de Baki (Kubán, con muros, foso, dos puertas y pasillo cubierto al río), la casa de Horus, la estela de Kubán y, al final del desierto, los pozos y las minas de Akita. En la del oeste, los dos templos de Abu Simbel, con el interior abierto. Todo está mucho más cerca que en la realidad (lo dicen las notas).
- **Estatuas:** `nuFig(tipo, opciones)` hace figuras de piedra pintadas (`sen`, `pie`, `osi`, `rei`) y `nuPon` las coloca con la altura que se pida. `nuPena` hace peña con vetas en una sola caja (sin juntas).
- **Ruta:** solo se va desde Asuán, con Tyau (`nuPatron`), porque Mindis no pasa la catarata. `vjRuta` decide el sentido con `VJ_PU[..].k`; hitos en `VJ_HITO.nubia` y `deNubia`.
- **El desierto no se cruza a pie:** un añadido a `evTick` devuelve a quien entra entre x = 412 y 560. Se va con la caravana (`nuAgua`), que solo sale si llega el agua (`nuCuenta`: de día no se llega nunca).
- **Lo que se hace:** la cuenta del agua y el camino (`nuAgua`, `nuCamino`), sacar agua (`nuPozo`), lavar oro (`nuLava`), tirar con arco a un muro (`nuArco`), el amanecer en el santuario (`nuSol`), escuchar los colosos (`nuGrieta`) y el cuenco y la palabra de Sati.
- Jaemope, el de las cartas, es ahora también una persona de Baki; te reconoce si le has escrito.
- Cuatro personas nuevas: 32 lecciones. Datos guardados en `mfz()`: `nubV, aki, akiP, poz, oroD, oroB, arN, arc, sol, pieL, grie, palS, cue`.
- Faltan Biblos, las lecciones para Clase y las traducciones.

## v534 · Tebas, fase 6: Asuán

- `315t_asuan.js` (nuevo): región `tb_asuan`. La isla de Abu entre dos brazos del Nilo (templos de Jnum y de Satis, templete de Amenhotep III, casas, escalera de la crecida), Sunu en la orilla del este (muelle, mercado, roca del rey), la cantera con el obelisco inacabado a tamaño real (41,75 m), la catarata con la isla de Sehel, y las tumbas del oeste con la carta de Pepi II.
- **Ríos:** el Nilo es `vjRio`; los otros dos brazos son `addRiver` (el del sur corta la isla de Sehel de la de Abu). De una orilla a otra se va con cuatro barqueros (`asBote`, `AS_PER.botes`, `vjPaso`). En las pruebas de llegar a pie se parte de cada barquero y se excluye el agua con `riverWater`.
- **Ruta:** Asuán está al sur de Tebas, a una jornada. `vjRuta` lo trata aparte y usa el tercio del sur de `tb_rio`; los hitos los elige `vjHitos()`. Solo se va y se vuelve por Tebas (en `vjPatron`, `otros`).
- **Lo que se hace:** la zanja de la cantera (`asCuadrilla`/`asGolpe`: golpear, barrer, girar la bola), por qué no salió el obelisco (`asGrieta`), medir la crecida (`asNilo`; `asAgua()` da el nivel del día, de 35 a 55 palmos), subir un barco a cuerda por el canal (`asSirga`), la carta (`asCarta`) y un encargo entre Abdi y Nehesi (`mfz().pal`, de 1 a 3).
- Tres personas nuevas: 28 lecciones. Datos guardados en `mfz()`: `asuanV, bote, gol, golB, golD, gri, griF, nil, nilD, cat, catM, car, pal`.
- El paso `tbPiezas` sigue siendo el último: el próximo destino debe insertarse antes que él.
- Faltan Nubia y Biblos, las lecciones para Clase y las traducciones.

## v533 (28/12) · Tebas, fase 6 (2): Abidos
- **`314t_abidos.js`**: región `tb_abidos`. Templo de Seti I (dos patios, dos salas de columnas, siete capillas y el pasillo de la lista, con los 76 cartuchos dibujados: `AB_LISTA`), cerro del Osireion (no se entra), templo de Ramsés II, recinto de Osiris, capillas y estelas de la «escalera del dios grande», recinto de Jasejemuy, Peqer (Umm el-Qaab) con su suelo de vasijas, canal con muelle y dos barrios. Distancias acortadas; se dice en el juego. Tres lecciones más (son 25): Unnefer, Merire e Isetnofret. Ocho estelas.
- Qué se hace: buscar los reyes que faltan en la lista y decidir si se dicen sus nombres (`abLista`); encargar una estela propia que se queda en el mundo (`abCantero`, `abEstela`); la **gran salida de Osiris** (`abBarca` → `abSale`, cuatro tramos a pie, una noche y la vuelta; `AB_PR`); la vasija de Peqer; el barquito del padre de Hori, que se encarga y se cierra en Tebas (`mfz().bar` 1-3). La fiesta era anual y aquí sale cuando se llega: el juego lo avisa. Lo que era secreto se deja en secreto.
- **`312t_viajes.js`**: los viajes van ahora entre tres puertos. `VJ_PU[..].k` es el sitio de cada uno en la ruta entera, y `vjRuta(de,a)` da sentido, jornadas y tramo. Mindis pregunta primero adónde: 4 deben por jornada. En el viaje entero, la noche de Abdu deja bajarse allí. Para otro destino en el Nilo: `VJ_PU`, `nileX`, `sqMount`, `VJ_OBJ`, `VJ_DATO`, `vjBaja`.
- `313t`: se sacan a funciones comunes `vjCalles`, `vjZona`, `vjMira` y `vjBurro`.
- Arreglado: en Tebas nadie llamaba a `flushPieces()`, y los juncos del río y de Menfis (v532) no se veían. Ahora hay un paso `tbPiezas`, que tiene que ir detrás del último destino que se construya.
- Fuentes leídas: Breasted I (§§ 661-670, 766-772) y III (§§ 225-268), Petrie (Abydos I-II), Murray, Kemp, Hayes, Erman. De memoria, y dicho en las notas: O'Connor, Simpson, Calverley, Kitchen, los nombres de la lista (ortografía simplificada) y los árboles del Osireion.
- Pruebas: `tebas.js viajes` hace Tebas, Abidos, Menfis y vuelta, y todo lo de Abidos; `mundo` y `suelto` (la página única) van ya por separado. Sin traducir. Faltan Asuán, Nubia, Biblos y las lecciones de Clase.

## v532 (28/12) · Tebas, fase 6 (1): el viaje por el Nilo y Menfis
- Propuesta 20 de `docs/investigacion_tebas.md`, primera entrega. Faltan Abidos, Asuán, Nubia y Biblos, y las lecciones de Clase.
- **`312t_viajes.js`**: región `tb_rio`. Mindis, el patrón, está en el muelle de Tebas y en el de Menfis. De piloto (gratis y con paga) se lleva el barco: A/D, W, y E para parar, hacer noche o dejar la vara. Hacia el norte, remos y corriente; hacia el sur, vela, y si cae el viento, la sirga. Tres jornadas y dos noches por sentido; bancos de arena, hipopótamos y otros barcos. De pasajero, 12 deben. `vjHondo` da la profundidad en codos. `state.tv.vj`; si se guarda en el río, se vuelve al muelle de salida. No hay viajes en la Historia ni en día malo. `VJ.rapida=1` acelera las pruebas.
- **`313t_menfis.js`**: región `tb_menfis` (Menfis, Guiza y Saqqara con las distancias acortadas; se dice en el juego). Tres lecciones más (son 22), nueve estelas, la pendiente de la pirámide (`mfSeked`), la cuerda y la arena mojada (`mfPiedra`), los grafitos de visitantes, las estelas de orejas, Apis, y borricos para ir de un sitio a otro.
- Lo que sale y entra del barco se añade o se quita del grupo: `visible=false` no basta, porque el descarte por distancia lo vuelve a encender.
- Fuentes leídas: Erman, Breasted III, Steindorff, Hayes, Petrie (Memphis I). De memoria, y dicho en las notas: Lehner, papiro Rhind, inscripción de Mai, grafitos de Zoser, física de la arena mojada (2014).
- Prueba: `tebas.js viajes` (ida y vuelta con un piloto automático). Sin traducir.

## v531 (28/12) · Tebas: el tribunal del pueblo, el pan del dios y «Un nombre en la lista»
- Propuestas 11, 13 y 14 de `docs/investigacion_tebas.md`.
- **`310t_tribunal.js`**: Ramose (no en la Historia mientras dura). Cinco casos (`TQ`), uno por día: dos versiones, tres preguntas de cinco y una propuesta; si se falla, se puede preguntar algo más. El de la herencia acaba en el oráculo, al que solo se le pregunta de sí o no (`tqDios`). Cada caso termina con lo que se sabe de casos reales (Heria, Naunajte, Merysejmet). `state.tv.trib`. Artículo `tribunal` en la Biblioteca. Casos y personas, inventados. El de Heria (óstracon Nash 1) y los burros (Janssen) van de memoria: no se han leído esos libros; McDowell, solo por la reseña.
- **`311t_pan_y_nombres.js`**: dos encargos más de Qenna (son 18). `te_pandios` sigue una hogaza del campo a la puerta de Karnak; las cifras de Medinet Habu no coinciden (3.220 en Erman, 5.500 en Kemp) y el juego lo dice. `te_shifra`, sobre personas esclavizadas y huidas: serio, sin violencia a la vista y sin premio por elegir una cosa u otra. Paso nuevo del motor, `elige` (sin respuesta buena); guarda en `state.tv.eleg`.
- Prueba: `tebas.js lejos` (tribunal) y `tebas.js encargos`. Sin traducir.

## v530 (28/12) · Tebas: días buenos y malos, cartas y «¿Quién lo cuenta?»
- Tres propuestas de `docs/investigacion_tebas.md` (1, 3 y 12) y dos correcciones: Merit habla ya del telar vertical (290t) y en la Historia (304t) la madre es tejedora y la vieja que da palmas, molinera (la lavandería profesional era de hombres: Robins, p. 120).
- **`307t_dias.js`**: dieciocho días documentados (`TD`), con fecha y fuente (Erman; Budge, a partir de Sallier IV y BM 10474). Cada día del juego vale por seis del calendario; si en esos seis hay uno apuntado, sale (`tdHoy`). Los demás se dan por buenos. Sale al despertar (`tdDlg`) o como aviso corto si no se ha dormido; se puede hacer caso o no, sin castigo. Cambia lo que dicen los puestos y la gente (`p` de cada día) y está en el diario, en «Fiestas». `state.tv.dias`.
- **`308t_cartas.js`**: Teti, barquero, en el muelle. Cuatro personas (`TCA`): tu hermana (texto propio de cada una de las ocho tierras, `TC_TIERRA`), Jaemope en Kubán, Nebnefer en Asuán y Tuya en Menfis; tres cartas de cada una. La respuesta tarda de 3 a 8 días (uno más si se escribe en día malo). Piden cosas; si se mandan, vuelve un regalo. Todo queda en el diario. `state.tv.cart`. Personas y noticias, inventadas; fórmulas, de Wente y del papiro Anastasi V.
- **`309t_versiones.js`**: Userhat. Diez parejas (`VR`); de cada texto se pregunta qué quería su autor. Cinco piden haber leído antes una estela (`ve`). `state.tv.ver`. Los textos son resúmenes, no citas.
- Prueba: `node herramientas/pruebas/tebas.js lejos`. Sin traducir (como el resto de Tebas).

## Investigación de Tebas (27/12, sin versión nueva)
- `docs/investigacion_tebas.md`: hallazgos, 20 propuestas y bibliografía (dice qué se leyó y qué no). Pendiente de que se elijan; no se ha implementado nada.
- Ampliada el 28/12 con pasajes de Kemp (ed. española) y Robins, en PDF aportados por quien dirige el proyecto (no están en el repositorio ni deben subirse). De Kitchen y McDowell solo hay reseñas. Las dos frases por corregir (telar de Merit, lavanderas de la Historia) se arreglaron en la v530.
- Robot de misiones: `pil_oro` falló una vez en el servidor (no en local). Si algo aparta a la persona del sitio, ahora lo anota y vuelve; si sigue parada, el fallo dice a qué distancia está y si la misión esperaba.

## v529 (27/12) · Tebas, fase 5: la Historia, los encargos y el regreso
- **La Historia** (`fuente/tebas/304t_historia.js`): «El gato y los gansos», diez capítulos con el motor de 044 (copiado con `copiar:` en `modulos.txt`). Quien juega busca a su padre, Pashed, dibujante de Deir el-Medina que se quedó ciego. El arranque está inspirado en una carta real, la del dibujante Pay a su hijo (óstracon Berlín P 11247). Pashed, Iset y Penamón son inventados y así se dice en las notas. Tres finales (`f.volver`, `f.ida`, `f.quedar` → `state.story.fin`). Guarda en `tebas-1250-v1-historia`.
  - Los textos admiten `{N}` (nombre), `{T}` (tierra), `{E}` (nombre egipcio), `{a/b}` (hombre/mujer) y `[[gato|nuevo|orejas|arpa|fin]]` (lascas dibujadas en un lienzo, `TS_DIB`). Se traducen en `tsT`, al pasar por `playScene`: las tarjetas (`intro`, `obj`, `end`) van sin marcas.
  - `prep` de un capítulo monta la escena: la noche del Valle (`tsNoche`) y el arpista (`tsArpista`); `clearActors` lo quita.
- **Los encargos** (`305t_encargos.js`): dieciséis, con el motor común 303. Los guarda Qenna, escriba de cartas, en el mercado. Se cobran en grano; la brújula y el cartel siguen al que está en marcha.
- **El regreso** (`306t_regreso.js`): con doce lecciones o casa propia, Abdi pregunta. `state.fx.nostos` = `volver` | `quedarse`, y un muro pintado con lo vivido (`trMuro`). «¿Y en tu tierra cómo es?»: ocho personas, con la respuesta guardada en el diario.
- **Arreglo en el motor común 303** (Atenas, Roma y Tebas): al cerrar un aviso de una misión, si el siguiente repaso llegaba antes que el botón, el aviso volvía a salir y podía saltarse un paso (`miAviso`, `MI.wait`).
- Pruebas: `node herramientas/pruebas/tebas.js historia` y `… encargos`.
- **Falta (fase 6):** los viajes (Menfis, Guiza, Abidos, Asuán, Nubia, Biblos) y las lecciones de Clase. El modo sigue «en construcción».
