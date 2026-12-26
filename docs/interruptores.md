# Interruptores de la dirección y envolturas

Generado por `herramientas/interruptores.py`. Un interruptor se añade a la dirección del juego (por ejemplo `atenas.html?modo=atenas&fl=0`). Los marcados con **nuevo** también se apagan todos a la vez con `?nuevo=0`, que deja el juego como antes de las optimizaciones de diciembre: es la primera prueba cuando algo se ve mal (así se localizaron las manchas negras de las colinas el 16/12).

## Interruptores (86)

| Interruptor | Con ?nuevo=0 | Módulo | Qué es |
|---|---|---|---|
| `?registro=1` |  | `000_inicio.js:11` | idioma (es / ca / en) |
| `?lm=0` | sí | `003_escena.js:11` | escena |
| `?wf=0` | sí | `043_bucle.js:22` | bucle |
| `?wl=0` | sí | `043_bucle.js:22` | bucle |
| `?prueba=1` |  | `154_pruebas_aula.js:5` | PROBAR CON ALUMNOS: dónde se atascan, encuesta breve e informe, y menos texto al empezar |
| `?op6=0` |  | `341_optimizacion_6.js:29` | OPTIMIZACIÓN 6 (5/12): diez propuestas, a partir de las pruebas del mini-PC (Intel N100) |
| `?avi=0` |  | `351_aves_en_una_malla.js:10` | PLAN DE 30 FPS · FASE 1.3: LAS AVES EN UNA MALLA (6/12) |
| `?stf=0` |  | `352_estatuas_fundidas.js:9` | PLAN DE 30 FPS · FASE 1 (6/12): ESTATUAS LEJANAS FUNDIDAS Y ANTORCHAS DE DÍA |
| `?zf=1` |  | `353_zonas_fundidas.js:16`, `363_ciudad_horneada.js:15` | PLAN DE 30 FPS · FASE 1 (7/12): LAS ZONAS DE CASAS CERCANAS, FUNDIDAS |
| `?hl=0` | sí | `354_casas_lejanas.js:9`, `361_interfaz_ligera.js:9` | PLAN DE 30 FPS · FASE 3 ADELANTADA (8/12; en el plan, «casas con un modelo más simple»): LAS CASAS Y MUROS LEJANOS, MÁS SENCILLOS |
| `?tg=0` | sí | `356_terreno_por_niveles.js:44` | PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS |
| `?tl=0` | sí | `356_terreno_por_niveles.js:12` | PLAN DE 30 FPS · FASE 3 ADELANTADA (10/12): EL TERRENO, MÁS SENCILLO LEJOS |
| `?pm=0` | sí | `357_personas_a_media_distancia.js:12` | PLAN DE 30 FPS · FASE 2 (10/12): LAS PERSONAS A MEDIA DISTANCIA, MÁS SENCILLAS |
| `?ps=0` | sí | `358_piezas_sueltas_lejanas.js:16`, `363_ciudad_horneada.js:19` | PLAN DE 30 FPS · FASE 1 (10/12): LAS PIEZAS SUELTAS LEJANAS |
| `?fv=0` | sí | `360_congelar_antes.js:32` | PLAN DE 30 FPS · FASE 2 (12/12): CONGELAR LO QUIETO ANTES |
| `?fz=0` | sí | `360_congelar_antes.js:9` | PLAN DE 30 FPS · FASE 2 (12/12): CONGELAR LO QUIETO ANTES |
| `?ec=0` | sí | `362_escena_por_casillas.js:11` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?ef=0` | sí | `362_escena_por_casillas.js:58` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?ef=1` |  | `362_escena_por_casillas.js:57` | PLAN DE 30 FPS · FASE 2: LA ESCENA POR CASILLAS |
| `?zf=0` | sí | `363_ciudad_horneada.js:15` | PLAN DE 30 FPS · FASE 2: LA CIUDAD HORNEADA |
| `?pz=0` | sí | `365_menos_trabajo_lejano.js:14`, `365_menos_trabajo_lejano.js:15`, `365_menos_trabajo_lejano.js:16` … | PLAN DE 20 FPS (9/12): MENOS TRABAJO EN LO LEJANO Y EN LO QUE NO SE NOTA |
| `?gm=0` | sí | `366_gente_mas_barata.js:11` | PLAN DE 20 FPS · 2 (9/12): LA GENTE, MÁS BARATA EN EL PROCESADOR |
| `?rh=0` | sí | `367_rotulos_en_una_hoja.js:10` | PLAN DE 20 FPS · 3 (9/12): LOS «RÓTULOS» (SPRITES) DIBUJADOS POR LOTES |
| `?mu=0` | sí | `368_material_unico.js:9` | PLAN DE 20 FPS · 4 (9/12): UN SOLO MATERIAL PARA LO DE COLOR LISO |
| `?mx=0` | sí | `368_material_unico.js:20`, `368_material_unico.js:27` | PLAN DE 20 FPS · 4 (9/12): UN SOLO MATERIAL PARA LO DE COLOR LISO |
| `?vl=0` | sí | `368_vegetacion_lejana.js:14`, `383_version_lejana.js:11` | PLAN DE 30 FPS · INFORME 22 (11/12): LA VEGETACIÓN LEJANA, MÁS SENCILLA Y SOLO LA DEL ENCUADRE |
| `?cl=0` | sí | `369_casas_por_tipo.js:28` | PLAN DE 20 FPS · 5 (9/12): CASAS Y MUROS, UNA LISTA POR TIPO DE PIEZA |
| `?ct=0` | sí | `369_casas_por_tipo.js:9`, `385_capas_por_turnos.js:10` | PLAN DE 20 FPS · 5 (9/12): CASAS Y MUROS, UNA LISTA POR TIPO DE PIEZA |
| `?g1=0` | sí | `370_gente_en_la_grafica.js:44` | PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA |
| `?gg=0` | sí | `370_gente_en_la_grafica.js:13` | PLAN DE 20 FPS · 6 (9/12): LA GENTE, ANIMADA EN LA TARJETA GRÁFICA |
| `?bq=0` | sí | `371_brujula_quieta.js:9`, `371_brujula_quieta.js:18` | PLAN DE 20 FPS · 7 (10/12): BRÚJULA QUIETA Y GENTE LIGERA ANTES |
| `?pd=0` | sí | `372_piezas_diminutas.js:15` | PLAN DE 20 FPS · 8 (10/12): PIEZAS DIMINUTAS FUERA Y PIEZAS REDONDAS LEJANAS MÁS SENCILLAS |
| `?gc=0` | sí | `373_gente_completa_solo_cerca.js:10` | PLAN DE 20 FPS · 9 (11/12): LA VERSIÓN COMPLETA DE LA GENTE, SOLO DE CERCA |
| `?mm=0` | sí | `374_escena_quieta.js:13` | PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA |
| `?mw=0` | sí | `374_escena_quieta.js:13` | PLAN DE 30 FPS · INFORME 22 (11/12): LA ESCENA QUIETA Y MENOS LLAMADAS EN EL ÁGORA |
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
| `?pb=0` | sí | `392_presupuesto_por_importancia.js:14` | IDEAS DE JUEGOS (13/12) · J6: UN PRESUPUESTO DE TIEMPO PARA LAS TAREAS DE FONDO |
| `?tt=0` | sí | `393_trabajo_troceado.js:10` | IDEAS DE JUEGOS (13/12) · J9: EL TRABAJO PESADO, TROCEADO POR TIEMPO |
| `?rc=0` | sí | `396_ritmo_estable.js:11` | IDEAS DE JUEGOS (14/12) · K8: RITMO ESTABLE PARA QUE EL EQUIPO NO SE CALIENTE |
| `?qf=0` | sí | `397_orden_segun_quien_frena.js:9` | IDEAS DE JUEGOS (14/12) · K7: ORDEN DE DIBUJO SEGÚN QUIÉN FRENA |
| `?ca=0` | sí | `398_calima.js:9` | IDEAS DE JUEGOS (14/12) · K5: CALIMA CON LÍMITE DE DIBUJO (SOLO EN EL NIVEL BAJO) |
| `?lr=0` | sí | `399_lista_reutilizada.js:12` | IDEAS DE JUEGOS (14/12) · K2: LA LISTA DE DIBUJO SE REUTILIZA |
| `?en=0` | sí | `400_escalado_nitido.js:10` | IDEAS DE JUEGOS (14/12) · K6: MENOS RESOLUCIÓN SIN QUE SE VEA BORROSO |
| `?ga=0` | sí | `401_gente_lejana_aparte.js:11` | IDEAS DE JUEGOS (14/12) · K1: LO LEJANO Y ESCONDIDO, FUERA DE LA ESCENA |
| `?fo=0` | sí | `402_fotos_de_lejos.js:14` | IDEAS DE JUEGOS (14/12) · K3 + K4: LO LEJANO EN «FOTOS DESDE 8 LADOS», EN UNA SOLA LLAMADA |
| `?im=0` | sí | `402_fotos_de_lejos.js:14` | IDEAS DE JUEGOS (14/12) · K3 + K4: LO LEJANO EN «FOTOS DESDE 8 LADOS», EN UNA SOLA LLAMADA |
| `?gq=0` | sí | `403_tiempo_de_la_grafica.js:8` | IDEAS DE JUEGOS (14/12) · K10: MEDIR EL TIEMPO DE LA GRÁFICA DE VERDAD |
| `?fj=0` | sí | `404_fondo_lejano.js:15` | IDEAS DE JUEGOS (15/12) · L3: EL FONDO LEJANO, A MENOS RITMO |
| `?l10=0` |  | `404_fondo_lejano.js:78` | IDEAS DE JUEGOS (15/12) · L3: EL FONDO LEJANO, A MENOS RITMO |
| `?ab=0` | sí | `405_presupuesto_de_animacion.js:9` | IDEAS DE JUEGOS (15/12) · L2: PRESUPUESTO DE ANIMACIÓN |
| `?l8=0` |  | `406_vida_lejana_de_los_animales.js:12` |  |
| `?vz=0` |  | `407_voces_de_sonido.js:11` |  |
| `?bc=0` | sí | `408_bateria_y_calor.js:10` |  |
| `?tc=0` | sí | `409_texturas_comprimidas.js:11` |  |
| `?ml=0` | sí | `410_mallas_ligeras.js:13` |  |
| `?ms=0` |  | `410_mallas_ligeras.js:13` |  |
| `?sg=0` | sí | `412_sombras_guardadas.js:11` |  |
| `?se=0` |  | `413_compilar_sin_esperar.js:11` | IDEAS DE JUEGOS (15/12) · M10: MENOS VARIANTES DE SOMBREADOR Y COMPILAR SIN ESPERAR |
| `?se=1` |  | `413_compilar_sin_esperar.js:11` | IDEAS DE JUEGOS (15/12) · M10: MENOS VARIANTES DE SOMBREADOR Y COMPILAR SIN ESPERAR |
| `?di=0` | sí | `417_dibujos_internos_directos.js:9` | INFORME 28: DIBUJOS INTERNOS DIRECTOS A THREE.JS |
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

## Funciones con más envolturas

Cada `{const f=X;X=function(…){…f(…)…}}` añade una capa. Muchas capas sobre la misma función hacen más difícil seguir lo que pasa en cada imagen; cuando se toque una de estas partes, conviene juntar las capas en una sola función (y medir antes y después).

| Función | Envolturas | Módulos |
|---|---|---|
| `uxTick` | 45 | 146_atencion_mas.js, 148_aprender.js, 149_atenea_minerva.js, 151_diez_ideas.js, 154_pruebas_aula.js, 157_llegada.js, 160_voces_musica.js, 164_girarse_al_hablar.js, 166_repaso.js, 168_saltar_muretes.js, 170_consecuencias. |
| `egxAct0` | 27 | 113_templos_por_dentro.js, 114_vida_2.js, 117_el_tabano.js, 118_el_perro.js, 119_el_silencio.js, 120_el_oscuro.js, 125_bosques_celebres.js, 132_oficios_del_campo.js, 139_laurion.js, 140_creta_kit.js, 149_atenea_minerva.j |
| `renderer.render` | 13 | 360_congelar_antes.js, 362_escena_por_casillas.js, 364_niebla_ajustable.js, 367_rotulos_en_una_hoja.js, 368_vegetacion_lejana.js, 369_casas_por_tipo.js, 370_gente_en_la_grafica.js, 390_descarte_plano.js, 398_calima.js, 4 |
| `openDialog` | 12 | 131_personas_no_carteles.js, 151_diez_ideas.js, 154_pruebas_aula.js, 170_consecuencias.js, 211_jugar_mas.js, 229_jugabilidad_4.js, 235_jugabilidad_6.js, 322_personas_vivas.js, 335_dialogos_vivos.js, 430_accesibilidad_y_c |
| `gmDo` | 11 | 212_graficos.js, 213_jugar_mas_2.js, 216_jugar_mas_3.js, 219_prueba_de_rendimiento.js, 220_cazar_fallos.js, 223_jugar_solo.js, 227_vuelo_de_entrada.js, 230_jugabilidad_5.js, 232_lo_que_faltaba.js, 235_jugabilidad_6.js, 3 |
| `atCands` | 10 | 127_mirar_con_atencion_3.js, 133_modo_atencion.js, 137_sentarse_y_sombra.js, 146_atencion_mas.js, 173_arreglos_video.js, 197_estatuas_a_la_vista.js, 214_graficos_2.js, 218_correcciones_video_21_11.js, 248_ariadna.js |
| `accMenu` | 10 | 148_aprender.js, 151_diez_ideas.js, 180_aula_y_grupo.js, 189_calidad_automatica.js, 191_lectura_facil.js, 200_el_mensajero.js, 274_optimizacion_chromebook.js, 279_optimizacion_3.js, 386_modo_rendimiento_calidad.js, 430_a |
| `gmRight` | 9 | 134_tu_viaje_poco_a_poco.js, 138_paisaje_sonoro.js, 148_aprender.js, 158_honra.js, 166_repaso.js, 179_coleccionar.js, 180_aula_y_grupo.js, 202_figurillas_votivas.js, 276_metas.js |
| `bpMake` | 9 | 186_caras_cuerpos_y_estatuas.js, 196_multitudes_con_modelos.js, 214_graficos_2.js, 218_correcciones_video_21_11.js, 221_variedad_de_personajes.js, 233_correcciones_video_21_11_b.js, 269_figuras_optimizadas.js, 308_modelo |
| `updateSky` | 8 | 123_bosques.js, 207_sol_real.js, 208_portal_de_las_leyendas.js, 212_graficos.js, 231_graficos_4.js, 275_inframundo_2.js, 295_inframundo_completo.js, 333_graficos_9.js |
| `dzReport` | 8 | 154_pruebas_aula.js, 158_honra.js, 162_panel_docente.js, 166_repaso.js, 169_curriculo.js, 180_aula_y_grupo.js, 192_talleres_de_fuentes.js, 428_clase_docente.js |
| `bpKind` | 8 | 196_multitudes_con_modelos.js, 218_correcciones_video_21_11.js, 233_correcciones_video_21_11_b.js, 308_modelos_al_dia.js, 322_personas_vivas.js, 339_personas_8.js |
| `v2Spd` | 7 | 174_movimiento_dinamico.js, 202_figurillas_votivas.js, 254_catabasis.js, 329_albumes.js, 334_asociaciones.js, 337_game_feel_6.js, 338_game_feel_7.js |
| `interact` | 6 | 127_mirar_con_atencion_3.js, 168_saltar_muretes.js, 175_actividades_dinamicas.js, 248_ariadna.js, 271_jugabilidad_9.js, 338_game_feel_7.js |
| `renderOpts` | 6 | 151_diez_ideas.js, 166_repaso.js, 170_consecuencias.js, 175_actividades_dinamicas.js, 335_dialogos_vivos.js |
| `legStart` | 6 | 237_diomedes.js, 240_minotauro_y_portales.js, 253_desbloqueos_heroe.js, 254_catabasis.js, 280_leyendas_2.js, 290_talos_hefesto.js |
| `sail` | 5 | 151_diez_ideas.js, 257_jugabilidad_7.js, 260_jugabilidad_8.js, 271_jugabilidad_9.js, 421_destino_antes_de_llegar.js |
| `chunked` | 5 | 155_vegetacion.js, 182_relieves_y_detalle.js, 183_ropa_y_figura.js, 215_arboles_polyhaven.js |
| `pdData` | 5 | 166_repaso.js, 169_curriculo.js, 180_aula_y_grupo.js, 343_jugabilidad_11.js, 428_clase_docente.js |
| `int2Room` | 5 | 206_rocas_escaneadas.js, 208_portal_de_las_leyendas.js, 210_mas_leyendas.js, 214_graficos_2.js, 217_graficos_3.js |
| `int2Enter` | 5 | 210_mas_leyendas.js, 240_minotauro_y_portales.js, 253_desbloqueos_heroe.js, 254_catabasis.js, 336_umbrales.js |
| `drawCompass` | 5 | 218_correcciones_video_21_11.js, 225_hud_tematico.js, 226_momentos.js, 361_interfaz_ligera.js, 371_brujula_quieta.js |
| `legWin` | 5 | 240_minotauro_y_portales.js, 253_desbloqueos_heroe.js, 254_catabasis.js, 280_leyendas_2.js, 290_talos_hefesto.js |
| `hogarAct` | 5 | 252_premios_leyendas.js, 257_jugabilidad_7.js, 271_jugabilidad_9.js, 327_oraculos.js, 328_casa_huerto_y_trofeos.js |
| `makePerson` | 4 | 116_veinte_destinos_mas_modo_atenas.js, 184_personajes_blender.js, 186_caras_cuerpos_y_estatuas.js, 341_optimizacion_6.js |
| `toast` | 4 | 128_gestos.js, 173_arreglos_video.js, 200_el_mensajero.js, 226_momentos.js |
| `personWalk` | 4 | 129_personajes_atentos.js, 146_atencion_mas.js, 184_personajes_blender.js, 319_chromebook_4.js |
| `chooseMode` | 4 | 147_presentacion.js, 225_hud_tematico.js, 232_lo_que_faltaba.js, 243_objetos_polyhaven.js |
| `buildIslandMesh` | 4 | 161_rendimiento.js, 222_biomas.js, 292_destinos_bajo_demanda.js, 900_creta_y_arranque.js |
| `buildTerrain` | 4 | 161_rendimiento.js, 273_montanas.js, 274_optimizacion_chromebook.js, 900_creta_y_arranque.js |

Total: 816 envolturas sobre 456 funciones.
