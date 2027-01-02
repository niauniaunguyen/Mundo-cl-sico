# Interruptores de la dirección y envolturas

Generado por `herramientas/interruptores.py`. Un interruptor se añade a la dirección del juego (por ejemplo `atenas.html?modo=atenas&fl=0`). Los marcados con **nuevo** también se apagan todos a la vez con `?nuevo=0`, que deja el juego como antes de las optimizaciones de diciembre: es la primera prueba cuando algo se ve mal (así se localizaron las manchas negras de las colinas el 16/12).

## Interruptores (200)

| Interruptor | Con ?nuevo=0 | Módulo | Qué es |
|---|---|---|---|
| `?registro=1` |  | `000_inicio.js:13` |  |
| `?fx=0` |  | `001_terreno.js:55` | terreno |
| `?lm=0` | sí | `003_escena.js:17` | escena |
| `?img6=0` |  | `036_acabado.js:44` | acabado: texturas procedurales y luz |
| `?wf=0` | sí | `043_bucle.js:22` | bucle |
| `?wl=0` | sí | `043_bucle.js:22` | bucle |
| `?prueba=1` |  | `154_pruebas_aula.js:5`, `532_prueba_con_gente.js:6` | PROBAR CON ALUMNOS: dónde se atascan, encuesta breve e informe, y menos texto al empezar |
| `?g4j=0` |  | `231_graficos_4.js:146` | GRÁFICOS (4): las diez propuestas del 22/11 |
| `?ic=0` | sí | `259_optimizacion.js:101` | OPTIMIZACIÓN: diez propuestas (27/11) |
| `?rng=0` |  | `261_graficos_7.js:19`, `270_impostores_blender.js:17` | GRÁFICOS (7): diez propuestas (27/11) |
| `?k11l=0` |  | `279_optimizacion_3.js:40` | OPTIMIZACIÓN SIN PERDER CALIDAD (28/11) |
| `?frb=0` |  | `292_destinos_bajo_demanda.js:27` | DESTINOS E INTERIORES: LO LEJANO NO OCUPA LA TARJETA GRÁFICA (29/11) |
| `?cb3g=0` |  | `311_chromebook_3.js:53` | CHROMEBOOKS, TERCERA RONDA: MÁS IMÁGENES POR SEGUNDO (29/11) |
| `?cb3m=0` |  | `311_chromebook_3.js:35` | CHROMEBOOKS, TERCERA RONDA: MÁS IMÁGENES POR SEGUNDO (29/11) |
| `?cb3u=0` |  | `311_chromebook_3.js:86` | CHROMEBOOKS, TERCERA RONDA: MÁS IMÁGENES POR SEGUNDO (29/11) |
| `?mt=0` |  | `320_memoria.js:10` | MEMORIA (4/12): los destinos, fundidos en pocas mallas |
| `?cd=0` | sí | `341_optimizacion_6.js:155` | OPTIMIZACIÓN 6 (5/12): diez propuestas, a partir de las pruebas del mini-PC (Intel N100) |
| `?op6=0` |  | `341_optimizacion_6.js:29` | OPTIMIZACIÓN 6 (5/12): diez propuestas, a partir de las pruebas del mini-PC (Intel N100) |
| `?avi=0` |  | `351_aves_en_una_malla.js:10` | PLAN DE 30 FPS · FASE 1.3: LAS AVES EN UNA MALLA (6/12) |
| `?stf=0` |  | `352_estatuas_fundidas.js:9` | PLAN DE 30 FPS · FASE 1 (6/12): ESTATUAS LEJANAS FUNDIDAS Y ANTORCHAS DE DÍA |
| `?zf=1` |  | `353_zonas_fundidas.js:16`, `363_ciudad_horneada.js:15` | PLAN DE 30 FPS · FASE 1 (7/12): LAS ZONAS DE CASAS CERCANAS, FUNDIDAS |
| `?hl=0` | sí | `354_casas_lejanas.js:9`, `361_interfaz_ligera.js:9` | PLAN DE 30 FPS · FASE 3 ADELANTADA (8/12; en el plan, «casas con un modelo más simple»): LAS CASAS Y MUROS LEJANOS, MÁS SENCILLOS |
| `?tg=0` | sí | `356_terreno_por_niveles.js:44` | PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS |
| `?tl=0` | sí | `356_terreno_por_niveles.js:12` | PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS |
| `?pm=0` | sí | `357_personas_a_media_distancia.js:12` | PLAN DE 30 FPS · FASE 2 (10/12): LAS PERSONAS A MEDIA DISTANCIA, MÁS SENCILLAS |
| `?sve=0` | sí | `357b_sin_esperar_a_la_grafica.js:10` | (v567, informe 30) SIN ESPERAR A LA TARJETA AL DIBUJAR |
| `?ps=0` | sí | `358_piezas_sueltas_lejanas.js:16`, `363_ciudad_horneada.js:19` | PLAN DE 30 FPS · FASE 1 (10/12): LAS PIEZAS SUELTAS LEJANAS |
| `?fv=0` | sí | `360_congelar_antes.js:32` | PLAN DE 30 FPS · FASE 2 (12/12): CONGELAR LO QUIETO ANTES |
| `?fz=0` | sí | `360_congelar_antes.js:9` | PLAN DE 30 FPS · FASE 2 (12/12): CONGELAR LO QUIETO ANTES |
| `?ec=0` | sí | `362_escena_por_casillas.js:11` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?ef=0` | sí | `362_escena_por_casillas.js:118` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?ef=1` |  | `362_escena_por_casillas.js:117` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?mr=0` | sí | `362_escena_por_casillas.js:43` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?un=0` | sí | `362_escena_por_casillas.js:57` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?zf=0` | sí | `363_ciudad_horneada.js:15` | PLAN DE 30 FPS · FASE 2: LA CIUDAD HORNEADA |
| `?pz=0` | sí | `365_menos_trabajo_lejano.js:14`, `365_menos_trabajo_lejano.js:15`, `365_menos_trabajo_lejano.js:16` … | PLAN DE 20 FPS (9/12): MENOS TRABAJO EN LO LEJANO Y EN LO QUE NO SE NOTA |
| `?gm=0` | sí | `366_gente_mas_barata.js:11` | PLAN DE 20 FPS · 2 (9/12): LA GENTE, MÁS BARATA EN EL PROCESADOR |
| `?rh=0` | sí | `367_rotulos_en_una_hoja.js:10` | PLAN DE 20 FPS · 3 (9/12): LOS «RÓTULOS» (SPRITES) DIBUJADOS POR LOTES |
| `?mu=0` | sí | `368_material_unico.js:9` | PLAN DE 20 FPS · 4 (9/12): UN SOLO MATERIAL PARA LO DE COLOR LISO |
| `?mx=0` | sí | `368_material_unico.js:20`, `368_material_unico.js:27` | PLAN DE 20 FPS · 4 (9/12): UN SOLO MATERIAL PARA LO DE COLOR LISO |
| `?vl=0` | sí | `368_vegetacion_lejana.js:14`, `383_version_lejana.js:11` | PLAN DE 30 FPS · INFORME 22 (11/12): LA VEGETACIÓN LEJANA, MÁS SENCILLA Y SOLO LA DEL ENCUADRE |
| `?cl=0` | sí | `369_casas_por_tipo.js:28` | PLAN DE 20 FPS · 5 (9/12): CASAS Y MUROS, UNA LISTA POR TIPO DE PIEZA |
| `?ct=0` | sí | `369_casas_por_tipo.js:9`, `385_capas_por_turnos.js:10` | PLAN DE 20 FPS · 5 (9/12): CASAS Y MUROS, UNA LISTA POR TIPO DE PIEZA |
| `?g1=0` | sí | `370_gente_en_la_grafica.js:47` | PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA |
| `?gg=0` | sí | `370_gente_en_la_grafica.js:13` | PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA |
| `?gpm=0` |  | `370_gente_en_la_grafica.js:33` | PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA |
| `?bq=0` | sí | `371_brujula_quieta.js:9`, `371_brujula_quieta.js:19` | PLAN DE 20 FPS · 7 (10/12): BRÚJULA QUIETA Y GENTE LIGERA ANTES |
| `?pd=0` | sí | `372_piezas_diminutas.js:15` | PLAN DE 20 FPS · 8 (10/12): PIEZAS DIMINUTAS FUERA Y PIEZAS REDONDAS LEJANAS MÁS SENCILLAS |
| `?gc=0` | sí | `373_gente_completa_solo_cerca.js:10` | PLAN DE 20 FPS · 9 (11/12): LA VERSIÓN COMPLETA DE LA GENTE, SOLO DE CERCA |
| `?mm=0` | sí | `374_escena_quieta.js:13` | PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA |
| `?mw=0` | sí | `374_escena_quieta.js:13` | PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA |
| `?wq=0` | sí | `374_escena_quieta.js:33` | PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA |
| `?mc=0` | sí | `377_materiales_compartidos.js:11` | INFORME 23 · 4: LOS MATERIALES IGUALES, COMPARTIDOS |
| `?gt=0` | sí | `378_ganchos_por_turnos.js:15` | INFORME 23 · 6: LAS TAREAS DEL BUCLE QUE NO HACEN FALTA EN CADA IMAGEN, POR TURNOS |
| `?pc=0` | sí | `379_sombreadores_antes.js:9`, `394_precalentar.js:10` | INFORME 23 · 8: LOS SOMBREADORES, PREPARADOS ANTES DE HACER FALTA |
| `?mi=0` | sí | `381_material_propio_de_las_copias.js:13` | MIENTRAS SE CARGA EL MINI PC (13/12): CADA GRUPO DE COPIAS CON SU MATERIAL |
| `?cp=0` | sí | `382_fusion_lejana.js:11` | PLAN «COMO SKYRIM» · FASE 2 (13/12): LA FUSIÓN TAMBIÉN EN LO LEJANO |
| `?dz=0` | sí | `382_fusion_lejana.js:16` | PLAN «COMO SKYRIM» · FASE 2 (13/12): LA FUSIÓN TAMBIÉN EN LO LEJANO |
| `?ex=0` | sí | `382_fusion_lejana.js:30` | PLAN «COMO SKYRIM» · FASE 2 (13/12): LA FUSIÓN TAMBIÉN EN LO LEJANO |
| `?fl=0` | sí | `382_fusion_lejana.js:11` | PLAN «COMO SKYRIM» · FASE 2 (13/12): LA FUSIÓN TAMBIÉN EN LO LEJANO |
| `?vr=0` | sí | `384_visibilidad_recordada.js:11` | PLAN «COMO SKYRIM» · FASE 4 (13/12): VISIBILIDAD RECORDADA |
| `?qh=0` |  | `387_grupos_quietos.js:10` | INFORME 25 (13/12): LOS GRUPOS QUE LLEVAN RATO QUIETOS SE REVISAN MENOS |
| `?qp=0` |  | `387_grupos_quietos.js:10` | INFORME 25 (13/12): LOS GRUPOS QUE LLEVAN RATO QUIETOS SE REVISAN MENOS |
| `?qs=0` | sí | `387_grupos_quietos.js:10` | INFORME 25 (13/12): LOS GRUPOS QUE LLEVAN RATO QUIETOS SE REVISAN MENOS |
| `?so=0` | sí | `388_orden_por_sombreador.js:9` | IDEAS DE JUEGOS (13/12) · J1: LAS LLAMADAS, ORDENADAS POR SOMBREADOR |
| `?pw=0` | sí | `389_paso_en_la_grafica.js:19` | IDEAS DE JUEGOS (13/12) · J2: LAS FIGURAS DE PIEZAS, UNA MALLA QUE ANDA EN LA GRÁFICA |
| `?lp=0` | sí | `390_descarte_plano.js:11`, `411_luces_por_distancia.js:9` | IDEAS DE JUEGOS (13/12) · J4: DESCARTE EN LISTA PLANA DE LOS GRUPOS QUIETOS |
| `?vg=0` | sí | `391_visibilidad_guardada.js:13` | IDEAS DE JUEGOS (13/12) · J5: LA VISIBILIDAD, PRECALCULADA Y GUARDADA |
| `?ch=0` | sí | `392_presupuesto_por_importancia.js:30` | IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO |
| `?cu=0` | sí | `392_presupuesto_por_importancia.js:23` | IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO |
| `?pb=0` | sí | `392_presupuesto_por_importancia.js:14` | IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO |
| `?rl=0` | sí | `392_presupuesto_por_importancia.js:44` | IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO |
| `?tt=0` | sí | `393_trabajo_troceado.js:10` | IDEAS DE JUEGOS (13/12) · J9: EL TRABAJO PESADO, TROCEADO POR TIEMPO |
| `?rc=0` | sí | `396_ritmo_estable.js:13` | IDEAS DE JUEGOS (14/12) · K8: RITMO ESTABLE PARA QUE EL EQUIPO NO SE CALIENTE |
| `?qf=0` | sí | `397_orden_segun_quien_frena.js:9` | IDEAS DE JUEGOS (14/12) · K7: ORDEN DE DIBUJO SEGÚN QUIÉN FRENA |
| `?ca=0` | sí | `398_calima.js:9` | IDEAS DE JUEGOS (14/12) · K5: CALIMA CON LÍMITE DE DIBUJO (SOLO EN EL NIVEL BAJO) |
| `?lr=0` | sí | `399_lista_reutilizada.js:12` | IDEAS DE JUEGOS (14/12) · K2: LA LISTA DE DIBUJO SE REUTILIZA |
| `?en=0` | sí | `400_escalado_nitido.js:10` | IDEAS DE JUEGOS (14/12) · K6: MENOS RESOLUCIÓN SIN QUE SE VEA BORROSO |
| `?ga=0` | sí | `401_gente_lejana_aparte.js:11` | IDEAS DE JUEGOS (14/12) · K1: LO LEJANO Y ESCONDIDO, FUERA DE LA ESCENA |
| `?fo=0` | sí | `402_fotos_de_lejos.js:14` | IDEAS DE JUEGOS (14/12) · K3 + K4: LO LEJANO EN «FOTOS DESDE 8 LADOS», EN UNA SOLA LLAMADA |
| `?im=0` | sí | `402_fotos_de_lejos.js:14` | IDEAS DE JUEGOS (14/12) · K3 + K4: LO LEJANO EN «FOTOS DESDE 8 LADOS», EN UNA SOLA LLAMADA |
| `?gq=0` | sí | `403_tiempo_de_la_grafica.js:8`, `436_graficos_q.js:11` | IDEAS DE JUEGOS (14/12) · K10: MEDIR EL TIEMPO DE LA GRÁFICA DE VERDAD |
| `?fj=0` | sí | `404_fondo_lejano.js:15` | IDEAS DE JUEGOS (15/12) · L3: EL FONDO LEJANO, A MENOS RITMO |
| `?l10=0` |  | `404_fondo_lejano.js:83` | IDEAS DE JUEGOS (15/12) · L3: EL FONDO LEJANO, A MENOS RITMO |
| `?ab=0` | sí | `405_presupuesto_de_animacion.js:9` | IDEAS DE JUEGOS (15/12) · L2: PRESUPUESTO DE ANIMACIÓN |
| `?l8=0` |  | `406_vida_lejana_de_los_animales.js:12` |  |
| `?vz=0` |  | `407_voces_de_sonido.js:11` |  |
| `?bc=0` | sí | `408_bateria_y_calor.js:10` |  |
| `?tc=0` | sí | `409_texturas_comprimidas.js:11`, `492_textos_en_capas.js:8`, `543_trabajos_del_campo.js:6` |  |
| `?ml=0` | sí | `410_mallas_ligeras.js:13` |  |
| `?ms=0` |  | `410_mallas_ligeras.js:13` |  |
| `?sg=0` | sí | `412_sombras_guardadas.js:11` |  |
| `?se=0` |  | `413_compilar_sin_esperar.js:11` | IDEAS DE JUEGOS (15/12) · M10: MENOS VARIANTES DE SOMBREADOR Y COMPILAR SIN ESPERAR |
| `?se=1` |  | `413_compilar_sin_esperar.js:11` | IDEAS DE JUEGOS (15/12) · M10: MENOS VARIANTES DE SOMBREADOR Y COMPILAR SIN ESPERAR |
| `?di=0` | sí | `417_dibujos_internos_directos.js:9` | INFORME 28: DIBUJOS INTERNOS DIRECTOS A THREE.JS |
| `?jd=0` | sí | `418_dibujo_multiple.js:58` | IDEAS DE JUEGOS (15/12) · N1: DIBUJO MÚLTIPLE DE LAS CASILLAS FUNDIDAS |
| `?md=0` | sí | `418_dibujo_multiple.js:17` | IDEAS DE JUEGOS (15/12) · N1: DIBUJO MÚLTIPLE DE LAS CASILLAS FUNDIDAS |
| `?ta=0` | sí | `418_dibujo_multiple.js:20` | IDEAS DE JUEGOS (15/12) · N1: DIBUJO MÚLTIPLE DE LAS CASILLAS FUNDIDAS |
| `?qe=0` | sí | `419_quietud_escalonada.js:9` | IDEAS DE JUEGOS (15/12) · N4: QUIETUD ESCALONADA AL RECOLOCAR |
| `?pp=0` | sí | `420_compilar_en_paralelo.js:18` | IDEAS DE JUEGOS (15/12) · N5 + N6: SOMBREADORES DE TODA LA ESCENA, EN PARALELO Y SIN ESPERAR |
| `?dv=0` | sí | `421_destino_antes_de_llegar.js:9` | IDEAS DE JUEGOS (15/12) · N7: EL DESTINO SE PREPARA DETRÁS DE LA PANTALLA DEL VIAJE |
| `?sb=0` | sí | `422_imagenes_sin_basura.js:12` | IDEAS DE JUEGOS (15/12) · N9: IMÁGENES SIN BASURA |
| `?gv=0` | sí | `423_grupos_sin_nada_que_dibujar.js:11` | IDEAS DE JUEGOS (15/12) · N3: LISTAS DE DIBUJO PREPARADAS (FUERA LOS GRUPOS SIN NADA QUE DIBUJAR) |
| `?lv=0` | sí | `424_luces_iguales_en_el_fondo.js:12` | TANDA N (15/12) · LAS MISMAS LUCES EN EL FONDO LEJANO QUE EN LA IMAGEN |
| `?cr=0` |  | `427_carga_rapida.js:11` | CARGA MÁS RÁPIDA SIN CAMBIAR EL MUNDO (16/12) |
| `?pre=0` |  | `428_clase_docente.js:15` | MODO CLASE PARA EL DOCENTE (16/12): ANTES Y DESPUÉS, REPASO, FICHAS E INFORME |
| `?guia=0` |  | `430_accesibilidad_y_comienzo.js:57` | ACCESIBILIDAD 3 Y EL PRIMER CUARTO DE HORA (16/12) |
| `?mf=0` | sí | `435_optimizacion_q.js:17` | OPTIMIZACIÓN Q (17/12): MEMORIA A LA VISTA, INTERFAZ QUIETA, MENÚS SOBRE IMAGEN FIJA |
| `?vsb=0` |  | `437_pompeya_en_italia.js:20` | POMPEYA EN TODA ITALIA (17/12, modo Roma) |
| `?gf8=0` | sí | `439_game_feel_8.js:11` | GAME FEEL 8 (17/12): ideas de juegos famosos (1 de 3) |
| `?hj=0` | sí | `442_ideas_adivinanzas_aduana.js:16`, `448_obras_y_oficios.js:13` | JUGABILIDAD R (18/12), 1-3: GABINETE DE IDEAS · DUELO DE ADIVINANZAS · ADUANA |
| `?dcf=0` | sí | `445_decorar_a_tu_gusto.js:12` | DECORAR LA CASA A TU GUSTO (18/12) |
| `?sor=0` | sí | `446_sabidurias_de_oriente.js:7` | SABIDURÍAS DE ORIENTE EN LA ROMA DEL 80 (18/12) |
| `?trc=0` | sí | `447_tracios.js:7` | TRACIOS EN ATENAS (386 a.C.) Y EN ROMA (80 d.C.) (18/12) |
| `?w10=0` | sí | `448_obras_y_oficios.js:13` | JUGABILIDAD S (19/12), 1-4: TEMPLO BLOQUE A BLOQUE · BANCO DE TRABAJO · MECANISMOS · HUERTO |
| `?hbr=0` |  | `450_revision_rendimiento.js:4` | REVISIÓN DE RENDIMIENTO (v453, 19/12) |
| `?w11=0` |  | `451_pincel_telar_colmenas.js:17` | JUGABILIDAD T (19/12), 1-3: PINCEL Y FRAGMENTOS · TINTES Y TELAR · COLMENAS |
| `?w12=0` |  | `454_trueques_pleito_barrios.js:12` | JUGABILIDAD U (19/12), 1-3: CADENA DE TRUEQUES · PLEITO CON OBJECIONES · FAMA POR BARRIO |
| `?g12=0` | sí | `457_graficos_u.js:20` | GRÁFICOS U (19/12): diez retoques baratos que no estaban |
| `?o12=0` | sí | `458_optimizacion_u.js:27` | OPTIMIZACIÓN U (19/12): lo que quedaba de la revisión de la v453, medido antes de tocar |
| `?hpu=0` | sí | `459_personajes_historicos_u.js:11` | PERSONAJES HISTÓRICOS U (19/12): diez más en cada modo |
| `?ost80=0` |  | `460_ostia_80.js:9` | OSTIA EN EL AÑO 80 d.C. (19/12)  ·  ?ost80=0 vuelve a la Ostia anterior |
| `?tib80=0` |  | `461_tibur_80.js:11` | TÍBUR EN EL AÑO 80 d.C. (20/12)  ·  ?tib80=0 vuelve al Tíbur anterior |
| `?pra80=0` |  | `462_praeneste_80.js:12` | PRENESTE EN EL AÑO 80 d.C. (20/12)  ·  ?pra80=0 vuelve a la Preneste anterior |
| `?nem80=0` |  | `463_nemi_80.js:10` | EL SANTUARIO DE DIANA EN NEMI, AÑO 80 d.C. (20/12)  ·  ?nem80=0 vuelve al Nemi anterior |
| `?cap80=0` |  | `464_capua_80.js:11` | CAPUA EN EL AÑO 80 d.C. (20/12)  ·  ?cap80=0 vuelve a la Capua anterior |
| `?cum80=0` |  | `465_cumas_80.js:13` | CUMAS Y BAYAS EN EL AÑO 80 d.C. (20/12)  ·  ?cum80=0 vuelve al mapa anterior |
| `?pom80=0` |  | `466_pompeya_80.js:14` | POMPEYA EN EL AÑO 80 d.C. (20/12)  ·  ?pom80=0 vuelve al mapa anterior |
| `?nea80=0` |  | `467_neapolis_80.js:15` | NEÁPOLIS EN EL AÑO 80 d.C. (20/12)  ·  ?nea80=0 vuelve al mapa anterior |
| `?bru80=0` |  | `468_brundisium_80.js:14` | BRUNDISIUM EN EL AÑO 80 d.C. (20/12)  ·  ?bru80=0 vuelve al mapa anterior |
| `?tar80=0` |  | `469_tarentum_80.js:15` | TARENTO EN EL AÑO 80 d.C. (20/12)  ·  ?tar80=0 vuelve al mapa anterior |
| `?pae80=0` |  | `470_paestum_80.js:15` | PAESTUM EN EL AÑO 80 d.C. (20/12)  ·  ?pae80=0 vuelve al mapa anterior |
| `?reg80=0` |  | `471_regium_80.js:13` | REGIUM EN EL AÑO 80 d.C. (20/12)  ·  ?reg80=0 vuelve al mapa anterior |
| `?sil80=0` |  | `472_sila_80.js:14` | LA SILA EN EL AÑO 80 d.C. (21/12)  ·  ?sil80=0 vuelve al mapa anterior |
| `?sae80=0` |  | `473_saepinum_80.js:15` | SAEPINUM EN EL AÑO 80 d.C. (21/12)  ·  ?sae80=0 vuelve al mapa anterior |
| `?cau80=0` |  | `474_caudium_80.js:13` | LAS HORCAS CAUDINAS EN EL AÑO 80 d.C. (21/12)  ·  ?cau80=0 vuelve al mapa anterior |
| `?asc80=0` |  | `475_asculum_80.js:12` | ASCULUM EN EL AÑO 80 d.C. (21/12)  ·  ?asc80=0 vuelve al mapa anterior |
| `?ari80=0` |  | `476_ariminum_80.js:14` | ARIMINUM EN EL AÑO 80 d.C. (21/12)  ·  ?ari80=0 vuelve al mapa anterior |
| `?cli80=0` |  | `477_clitumno_80.js:17` | LAS FUENTES DEL CLITUMNO EN EL AÑO 80 d.C. (21/12)  ·  ?cli80=0 vuelve al mapa anterior |
| `?rub80=0` |  | `478_rubicon_80.js:15` | EL RUBICÓN EN EL AÑO 80 d.C. (21/12)  ·  ?rub80=0 vuelve al mapa anterior |
| `?tq80=0` |  | `479_tarquinii_80.js:18` | TARQUINII EN EL AÑO 80 d.C. (21/12)  ·  ?tq80=0 vuelve al mapa anterior |
| `?ci80=0` |  | `480_ciminia_80.js:15` | EL BOSQUE CIMINIO EN EL AÑO 80 d.C. (21/12)  ·  ?ci80=0 vuelve al mapa anterior |
| `?lu80=0` |  | `481_lunae_80.js:16` | LAS CANTERAS DE LUNA EN EL AÑO 80 d.C. (22/12)  ·  ?lu80=0 vuelve al mapa anterior |
| `?po80=0` |  | `482_padus_80.js:18` | EL DELTA DEL PO EN EL AÑO 80 d.C. (22/12)  ·  ?po80=0 vuelve al mapa anterior |
| `?rv80=0` |  | `483_ravenna_80.js:15` | RÁVENA EN EL AÑO 80 d.C. (22/12)  ·  ?rv80=0 vuelve al mapa anterior |
| `?aqu80=0` |  | `484_aquileia_80.js:15` | AQUILEA EN EL AÑO 80 d.C. (22/12)  ·  ?aqu80=0 vuelve al mapa anterior |
| `?mdn80=0` |  | `485_mediolanum_80.js:13` | MEDIOLANUM EN EL AÑO 80 d.C. (22/12)  ·  ?mdn80=0 vuelve al mapa anterior |
| `?apr80=0` |  | `486_augusta_praetoria_80.js:14` | AUGUSTA PRAETORIA (AOSTA) EN EL AÑO 80 d.C. (22/12)  ·  ?apr80=0 vuelve al mapa anterior |
| `?cmm80=0` |  | `487_comum_80.js:13` | COMUM Y EL LAGO LARIO EN EL AÑO 80 d.C. (22/12)  ·  ?cmm80=0 vuelve al mapa anterior |
| `?vro80=0` |  | `488_verona_80.js:16` | VERONA EN EL AÑO 80 d.C. (22/12)  ·  ?vro80=0 vuelve al mapa anterior |
| `?lgu80=0` |  | `489_genua_80.js:14` | GENUA (GÉNOVA) EN EL AÑO 80 d.C. (22/12)  ·  ?lgu80=0 vuelve al mapa anterior |
| `?ifd=0` |  | `491_interfaz_que_se_descubre.js:13` | INFORME «DE BIEN A EXCELENTE», MEDIDA 5 (22/12): UNA INTERFAZ QUE SE DESCUBRE |
| `?pil=0` |  | `493_piloto_norte.js:14` | INFORME «DE BIEN A EXCELENTE»: EL PILOTO DEL NORTE DE ITALIA (22/12)  ·  ?pil=0 lo apaga |
| `?hn=0` |  | `494_hilo_del_nostos.js:15` | INFORME «DE BIEN A EXCELENTE», MEDIDA 1: EL NÓSTOS COMO HILO (22/12)  ·  ?hn=0 lo apaga |
| `?msb=0` |  | `495_mapa_del_saber.js:9` | INFORME «DE BIEN A EXCELENTE», MEDIDA 6: EL MAPA DEL SABER (22/12)  ·  ?msb=0 lo apaga |
| `?cpn=0` |  | `497_companero_de_viaje.js:12` | INFORME «DE BIEN A EXCELENTE», MEDIDA 7: EL COMPAÑERO DE VIAJE (22/12)  ·  ?cpn=0 lo apaga |
| `?vjd=0` |  | `498_viajes_con_decisiones.js:10` | INFORME «DE BIEN A EXCELENTE», MEDIDA 8: VIAJES CON DECISIONES (23/12)  ·  ?vjd=0 lo apaga |
| `?mut80=0` |  | `499_mutina_80.js:16` | MUTINA (AEMILIA) EN EL AÑO 80 d.C. (23/12)  ·  ?mut80=0 vuelve al mapa anterior |
| `?uv=0` |  | `500_una_sola_voz.js:15` | UNA SOLA VOZ EN PANTALLA (23/12)  ·  ?uv=0 lo apaga  ·  prefijo uv |
| `?via=0` |  | `501_viajes_calculados.js:13` | VIAJES CALCULADOS (24/12)  ·  ?via=0 lo apaga  ·  prefijo via |
| `?mno=0` |  | `502_manos_a_la_obra.js:11` | MANOS A LA OBRA (24/12): TRABAJOS QUE SE HACEN CON LAS MANOS  ·  ?mno=0 lo apaga |
| `?noc=0` |  | `503_noches_legibles.js:11` | PROPUESTA 7 (24/12): NOCHES LEGIBLES |
| `?pai=0` |  | `504_paisajes_propios.js:13` | PROPUESTA 7 (24/12), SEGUNDA MITAD: CADA REGIÓN, SU PAISAJE |
| `?son=0` |  | `505_sonidos_de_verdad.js:11` | 505 · QUE SE OIGA CADA LUGAR (v508) |
| `?gmi=0` |  | `506_las_tablas_quemadas.js:9` | LAS TABLAS QUEMADAS (24/12): EL GRAN MISTERIO (propuesta 3, modo Roma)  ·  ?gmi=0 lo apaga |
| `?prm=0` |  | `507_treinta_con_memoria.js:11` | PROPUESTA 4: TREINTA PERSONAJES CON MEMORIA (24/12)  ·  ?prm=0 lo apaga |
| `?flu=0` |  | `508_fluidez.js:10` | FLUIDEZ EN ORDENADORES MODESTOS (24/12, propuesta 6)  ·  ?flu=0 apaga lo de este módulo |
| `?epi=0` |  | `510_episodio_50_minutos.js:7` | EPISODIO DE 50 MINUTOS (25/12, propuesta 9): EL MOTOR  ·  ?epi=0 lo apaga |
| `?episodio=1` |  | `510_episodio_50_minutos.js:7` | EPISODIO DE 50 MINUTOS (25/12, propuesta 9): EL MOTOR  ·  ?epi=0 lo apaga |
| `?obra=1` |  | `513_tebas_candado.js:10` | TEBAS, LA TERCERA ÉPOCA: SU TARJETA Y SU CANDADO |
| `?lkb=0` | sí | `514_sendero_del_licabeto.js:10` | EL SENDERO DEL LICABETO (v538): UN CAMINO PARA CORRER, SALTAR Y ESQUIVAR |
| `?acx=0` |  | `516_dos_ritmos_y_accion.js:9` | DOS RITMOS Y LA BASE DE LA ACCIÓN (v541; propuesta 14 de diversión) |
| `?enm=0` |  | `517_encuentros_en_marcha.js:12` | ENCUENTROS EN MARCHA (v541; propuesta 3 de diversión) |
| `?rit=0` |  | `518_ritmo_y_retos.js:10` | CORRER CON RITMO Y RETOS CON MEDALLA (v541; propuestas 1, 4 y 12 de diversión) |
| `?rto=0` |  | `518_ritmo_y_retos.js:29` | CORRER CON RITMO Y RETOS CON MEDALLA (v541; propuestas 1, 4 y 12 de diversión) |
| `?pel=0` |  | `519_peligros_del_camino.js:13` | PELIGROS DEL CAMINO (v542; propuestas 5, 8 y 13 de diversión) |
| `?mej=0` |  | `520_mejoras.js:9` | MEJORAS QUE CAMBIAN CÓMO JUEGAS (v542; propuesta 11 de diversión) |
| `?cdd=0` |  | `521_por_la_ciudad.js:10` | POR LA CIUDAD (v543; propuestas 2, 6 y 7 de diversión) |
| `?cmr=0` |  | `522_caminos_con_riesgo.js:8` | CAMINOS CON RIESGO (v544; propuesta 1 de diversión, tanda 4): ROMA Y TEBAS |
| `?esr=0` |  | `523_pruebas_estrella.js:10` | LAS PRUEBAS ESTRELLA (v545; propuesta 9 de diversión, tanda 5) |
| `?uso=0` |  | `524_objetos_que_se_usan.js:10` | OBJETOS QUE SE USAN (v546; tanda 1 de los objetos)  ·  ?uso=0 lo apaga |
| `?abr=0` |  | `525_objetos_que_abren_caminos.js:12` | OBJETOS QUE ABREN CAMINOS (v547; tanda 2 de los objetos)  ·  ?abr=0 lo apaga |
| `?cmb=0` |  | `526_combinar_y_reaccionar.js:9` | COMBINAR Y REACCIONAR (v548; tanda 3 de los objetos)  ·  ?cmb=0 lo apaga |
| `?llg=0` |  | `529_la_llegada.js:12` | LA LLEGADA (v551; análisis del 30/12, medida 1)  ·  ?llg=0 lo apaga |
| `?cor=0` |  | `530_el_cordel.js:11` | EL CORDEL DE DOCE NUDOS (v552; análisis del 30/12, medidas 2 y 3)  ·  ?cor=0 lo apaga |
| `?img5=0` |  | `531_hombros_y_calles.js:9` | LA IMAGEN DE CERCA (v554; análisis del 30/12, medida 5)  ·  ?img5=0 lo apaga |
| `?dm=0` | sí | `534_lo_diminuto.js:7` | (v570) LO DIMINUTO, SOLO DE CERCA · ANIMALES DE UNA PIEZA |
| `?fs=0` | sí | `536_figuras_sencillas.js:10` | FIGURAS SENCILLAS PARA LA ACUARELA (31/12) |
| `?ctl=0` |  | `538_carteles_de_sucesos.js:9` | CARTELES DE SUCESOS (v582)  ·  ?ctl=0 lo apaga |
| `?cz=0` | sí | `541_caras_de_las_figuras_de_piezas.js:10` | LA CABEZA SENCILLA, TAMBIÉN EN LAS FIGURAS DE PIEZAS (v586, 1/1) |
| `?sol=0` | sí | `542_soltar_lo_retirado.js:8` | SOLTAR LO QUE YA NO VUELVE (v587) |
| `?ppr=0` | sí | `544_prepirron.js:8` | PREPIRRÓN, EL QUE VOLVIÓ DE LA INDIA (01/01) · modo Atenas |
| `?cva=0` | sí | `545_cuevas.js:11` | CUEVAS (1): EL MOTOR (01/01) · los tres modos |
| `?cfn=0` | sí | `545b_confines.js:7` | LOS CONFINES DE GRECIA Y ROMA (02/01): siete mapas para que cada cueva esté en su sitio |
| `?mis=0` |  | `548_misterios.js:10` | LAS ESFERAS MORADAS: LOS MISTERIOS, EN LOS TRES MODOS (v596)  ·  ?mis=0 lo apaga |
| `?conv=0` | sí | `550_convencer.js:7` | EL MEDIDOR DE CONVENCIMIENTO (02/01) · modo Atenas, prueba con tres personajes |
| `?fav=0` | sí | `551_favores_roma.js:8` | LA BALANZA DE FAVORES (03/01) · modo Roma, prueba con tres personajes |
| `?cabos=0` | sí | `552_cabos.js:9` | LOS CABOS SUELTOS (03/01) · medida 1: unir lo que ya existe · los tres modos |
| `?hilo=0` | sí | `553_hilo_grande.js:10` | EL HILO GRANDE (03/01) · medida 2: un gran objetivo por modo · los tres modos |
| `?letras=0` | sí | `554_letras_en_acuarela.js:7` | LAS INSCRIPCIONES EN ACUARELA (03/01, v604) |

## Funciones con más envolturas

Cada `{const f=X;X=function(…){…f(…)…}}` añade una capa. Muchas capas sobre la misma función hacen más difícil seguir lo que pasa en cada imagen; cuando se toque una de estas partes, conviene juntar las capas en una sola función (y medir antes y después).

| Función | Envolturas | Módulos |
|---|---|---|
| `uxTick` | 46 | 146_atencion_mas.js, 148_aprender.js, 149_atenea_minerva.js, 151_diez_ideas.js, 154_pruebas_aula.js, 157_llegada.js, 160_voces_musica.js, 164_girarse_al_hablar.js, 166_repaso.js, 168_saltar_muretes.js, 170_consecuencias. |
| `egxAct0` | 29 | 113_templos_por_dentro.js, 114_vida_2.js, 117_el_tabano.js, 118_el_perro.js, 119_el_silencio.js, 120_el_oscuro.js, 125_bosques_celebres.js, 132_oficios_del_campo.js, 139_laurion.js, 140_creta_kit.js, 149_atenea_minerva.j |
| `buildIslandMesh` | 23 | 161_rendimiento.js, 222_biomas.js, 292_destinos_bajo_demanda.js, 467_neapolis_80.js, 468_brundisium_80.js, 469_tarentum_80.js, 470_paestum_80.js, 471_regium_80.js, 473_saepinum_80.js, 475_asculum_80.js, 476_ariminum_80.j |
| `gmDo` | 20 | 212_graficos.js, 213_jugar_mas_2.js, 216_jugar_mas_3.js, 219_prueba_de_rendimiento.js, 220_cazar_fallos.js, 223_jugar_solo.js, 227_vuelo_de_entrada.js, 230_jugabilidad_5.js, 232_lo_que_faltaba.js, 235_jugabilidad_6.js, 3 |
| `gmRight` | 16 | 134_tu_viaje_poco_a_poco.js, 138_paisaje_sonoro.js, 148_aprender.js, 158_honra.js, 166_repaso.js, 179_coleccionar.js, 180_aula_y_grupo.js, 202_figurillas_votivas.js, 276_metas.js, 514_sendero_del_licabeto.js, 515_acuarel |
| `renderer.render` | 16 | 360_congelar_antes.js, 362_escena_por_casillas.js, 364_niebla_ajustable.js, 367_rotulos_en_una_hoja.js, 368_vegetacion_lejana.js, 369_casas_por_tipo.js, 370_gente_en_la_grafica.js, 390_descarte_plano.js, 398_calima.js, 4 |
| `openDialog` | 15 | 131_personas_no_carteles.js, 151_diez_ideas.js, 154_pruebas_aula.js, 170_consecuencias.js, 211_jugar_mas.js, 229_jugabilidad_4.js, 235_jugabilidad_6.js, 322_personas_vivas.js, 335_dialogos_vivos.js, 430_accesibilidad_y_c |
| `v2Spd` | 15 | 174_movimiento_dinamico.js, 202_figurillas_votivas.js, 254_catabasis.js, 329_albumes.js, 334_asociaciones.js, 337_game_feel_6.js, 338_game_feel_7.js, 439_game_feel_8.js, 440_game_feel_9.js, 442_ideas_adivinanzas_aduana.j |
| `defineSimple` | 14 | 282_alejandria.js, 460_ostia_80.js, 469_tarentum_80.js, 471_regium_80.js, 474_caudium_80.js, 477_clitumno_80.js, 480_ciminia_80.js, 481_lunae_80.js, 482_padus_80.js, 483_ravenna_80.js, 484_aquileia_80.js, 485_mediolanum_ |
| `destTrees` | 13 | 125_bosques_celebres.js, 222_biomas.js, 467_neapolis_80.js, 468_brundisium_80.js, 469_tarentum_80.js, 470_paestum_80.js, 471_regium_80.js, 473_saepinum_80.js, 475_asculum_80.js, 476_ariminum_80.js, 479_tarquinii_80.js, 5 |
| `atCands` | 11 | 127_mirar_con_atencion_3.js, 133_modo_atencion.js, 137_sentarse_y_sombra.js, 146_atencion_mas.js, 173_arreglos_video.js, 197_estatuas_a_la_vista.js, 214_graficos_2.js, 218_correcciones_video_21_11.js, 248_ariadna.js, 504 |
| `renderOpts` | 11 | 151_diez_ideas.js, 166_repaso.js, 170_consecuencias.js, 175_actividades_dinamicas.js, 335_dialogos_vivos.js, 437_pompeya_en_italia.js, 507_treinta_con_memoria.js, 530_el_cordel.js, 550_convencer.js, 551_favores_roma.js |
| `defineRomaDests` | 11 | 467_neapolis_80.js, 468_brundisium_80.js, 470_paestum_80.js, 473_saepinum_80.js, 475_asculum_80.js, 476_ariminum_80.js, 479_tarquinii_80.js, 487_comum_80.js, 488_verona_80.js, 489_genua_80.js, 499_mutina_80.js |
| `updateSky` | 10 | 123_bosques.js, 207_sol_real.js, 208_portal_de_las_leyendas.js, 212_graficos.js, 231_graficos_4.js, 275_inframundo_2.js, 295_inframundo_completo.js, 333_graficos_9.js, 503_noches_legibles.js, 533_imagen_pareja.js |
| `accMenu` | 10 | 148_aprender.js, 151_diez_ideas.js, 180_aula_y_grupo.js, 189_calidad_automatica.js, 191_lectura_facil.js, 200_el_mensajero.js, 274_optimizacion_chromebook.js, 279_optimizacion_3.js, 386_modo_rendimiento_calidad.js, 430_a |
| `dzReport` | 9 | 154_pruebas_aula.js, 158_honra.js, 162_panel_docente.js, 166_repaso.js, 169_curriculo.js, 180_aula_y_grupo.js, 192_talleres_de_fuentes.js, 428_clase_docente.js, 510_episodio_50_minutos.js |
| `bpMake` | 9 | 186_caras_cuerpos_y_estatuas.js, 196_multitudes_con_modelos.js, 214_graficos_2.js, 218_correcciones_video_21_11.js, 221_variedad_de_personajes.js, 233_correcciones_video_21_11_b.js, 269_figuras_optimizadas.js, 308_modelo |
| `readSign` | 8 | 190_entonces_y_ahora.js, 192_talleres_de_fuentes.js, 202_figurillas_votivas.js, 492_textos_en_capas.js, 493_piloto_norte.js, 494_hilo_del_nostos.js, 495_mapa_del_saber.js, 497_companero_de_viaje.js |
| `bpKind` | 8 | 196_multitudes_con_modelos.js, 218_correcciones_video_21_11.js, 233_correcciones_video_21_11_b.js, 308_modelos_al_dia.js, 322_personas_vivas.js, 339_personas_8.js |
| `placeCamera` | 8 | 227_vuelo_de_entrada.js, 337_game_feel_6.js, 338_game_feel_7.js, 414_modo_clase.js, 439_game_feel_8.js, 440_game_feel_9.js, 502_manos_a_la_obra.js, 523_pruebas_estrella.js |
| `interact` | 7 | 127_mirar_con_atencion_3.js, 168_saltar_muretes.js, 175_actividades_dinamicas.js, 248_ariadna.js, 271_jugabilidad_9.js, 338_game_feel_7.js, 497_companero_de_viaje.js |
| `sail` | 7 | 151_diez_ideas.js, 257_jugabilidad_7.js, 260_jugabilidad_8.js, 271_jugabilidad_9.js, 421_destino_antes_de_llegar.js, 498_viajes_con_decisiones.js, 501_viajes_calculados.js |
| `int2Room` | 7 | 206_rocas_escaneadas.js, 208_portal_de_las_leyendas.js, 210_mas_leyendas.js, 214_graficos_2.js, 217_graficos_3.js, 436_graficos_q.js, 545_cuevas.js |
| `startGame` | 7 | 219_prueba_de_rendimiento.js, 227_vuelo_de_entrada.js, 491_interfaz_que_se_descubre.js, 511_partida_segura.js, 516_dos_ritmos_y_accion.js, 529_la_llegada.js, 545b_confines.js |
| `legStart` | 7 | 237_diomedes.js, 240_minotauro_y_portales.js, 253_desbloqueos_heroe.js, 254_catabasis.js, 280_leyendas_2.js, 290_talos_hefesto.js, 545_cuevas.js |
| `pdData` | 6 | 166_repaso.js, 169_curriculo.js, 180_aula_y_grupo.js, 343_jugabilidad_11.js, 428_clase_docente.js, 510_episodio_50_minutos.js |
| `updateStats` | 6 | 199_moneda_en_pantalla.js, 229_jugabilidad_4.js, 276_metas.js, 530_el_cordel.js, 552_cabos.js, 553_hilo_grande.js |
| `int2Enter` | 6 | 210_mas_leyendas.js, 240_minotauro_y_portales.js, 253_desbloqueos_heroe.js, 254_catabasis.js, 336_umbrales.js, 545_cuevas.js |
| `jmDlg` | 6 | 335_dialogos_vivos.js, 520_mejoras.js, 521_por_la_ciudad.js, 538_carteles_de_sucesos.js, 550_convencer.js, 551_favores_roma.js |
| `fxJournal` | 6 | 545b_confines.js, 548_misterios.js, 550_convencer.js, 551_favores_roma.js, 552_cabos.js, 553_hilo_grande.js |

Total: 1138 envolturas sobre 550 funciones.
