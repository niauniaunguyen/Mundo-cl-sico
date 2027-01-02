# Envolturas

Generado por `herramientas/indice_modulos.py` al construir.

Muchos módulos amplían una función de otro sin tocarla: `{const f=X;X=function(…){f(…); …lo nuevo…}}`.
Esta tabla dice, para cada función ampliada, dónde nace y qué módulos la amplían, en orden (`número de módulo:línea`).
Al llamar a la función se ejecuta primero la última capa, que llama a la anterior, y así hasta la original.
`herramientas/pruebas/comprobar.js` falla si una capa apunta a algo que no es una función, y avisa si una capa no llama a la anterior.

570 funciones ampliadas, 1234 capas.

| Función | Nace en | Capas | Ampliada en |
|---|---|---:|---|
| `uxTick` | `091_para_que_sirven_los_objetos.js` | 60 | `146`:39 · `146`:85 · `146`:138 · `146`:156 · `148`:158 · `149`:354 · `151`:87 · `154`:32 · `156`:69 · `157`:90 · `158`:44 · `160`:32 · `164`:18 · `165`:46 · `166`:41 · `168`:45 · `170`:24 · `171`:38 · `172`:68 · `172`:118 · `173`:11 · `174`:55 · `175`:118 · `176`:30 · `179`:75 · `180`:67 · `181`:73 · `182`:69 · `184`:62 · `184`:84 · `186`:125 · `186`:160 · `186`:182 · `196`:38 · `196`:48 · `196`:92 · `198`:60 · `199`:38 · `200`:61 · `202`:76 · `203`:89 · `204`:189 · `205`:174 · `206`:50 · `208`:25 · `208`:149 · `208`:210 · `209`:16 · `211`:120 · `212`:105 · `213`:161 · `214`:130 · `215`:50 · `216`:155 · `217`:92 · `218`:72 · `218`:83 · `220`:35 · `222`:65 · `543`:28 |
| `egxAct0` | `060_egipto_2.js` | 29 | `113`:116 · `114`:118 · `117`:78 · `118`:73 · `119`:84 · `120`:100 · `120`:150 · `125`:37 · `132`:208 · `139`:49 · `140`:34 · `149`:352 · `150`:16 · `152`:70 · `153`:46 · `172`:100 · `175`:117 · `177`:88 · `178`:64 · `179`:72 · `204`:188 · `211`:87 · `299`:200 · `301`:93 · `303`:114 · `306`:113 · `349`:94 · `431`:28 · `545`:248 |
| `buildIslandMesh` | `012_escenarios_cuadrados.js` | 23 | `161`:18 · `222`:45 · `292`:15 · `467`:62 · `468`:52 · `469`:42 · `470`:61 · `471`:48 · `473`:41 · `475`:50 · `476`:54 · `479`:80 · `481`:40 · `482`:43 · `483`:43 · `484`:41 · `485`:32 · `486`:40 · `487`:46 · `488`:51 · `489`:52 · `499`:44 · `900`:407 |
| `gmDo` | `068_menu_del_juego.js` | 22 | `099`:151 · `101`:73 · `212`:22 · `213`:123 · `216`:142 · `219`:239 · `220`:110 · `223`:18 · `227`:159 · `230`:96 · `232`:63 · `235`:114 · `350`:46 · `491`:54 · `492`:35 · `493`:34 · `495`:83 · `497`:115 · `498`:86 · `500`:123 · `506`:229 · `507`:304 |
| `gmRight` | `121_menu_de_esc.js` | 16 | `134`:29 · `138`:40 · `148`:139 · `158`:40 · `166`:38 · `179`:73 · `180`:42 · `202`:74 · `276`:125 · `514`:258 · `515`:157 · `516`:35 · `518`:110 · `524`:241 · `536`:176 · `537`:71 |
| `openDialog` | `015_dialogo.js` | 15 | `131`:88 · `151`:63 · `154`:10 · `170`:28 · `170`:45 · `211`:46 · `229`:116 · `229`:154 · `235`:105 · `322`:33 · `335`:158 · `430`:73 · `507`:306 · `550`:160 · `551`:109 |
| `v2Spd` | `114_vida_2.js` | 15 | `174`:23 · `202`:59 · `254`:140 · `329`:53 · `334`:174 · `337`:37 · `338`:63 · `439`:91 · `440`:54 · `442`:108 · `514`:244 · `518`:26 · `519`:166 · `520`:29 · `522`:161 |
| `defineSimple` | `012_escenarios_cuadrados.js` | 14 | `282`:14 · `460`:18 · `469`:40 · `471`:46 · `474`:42 · `477`:54 · `480`:60 · `481`:56 · `482`:51 · `483`:49 · `484`:47 · `485`:37 · `486`:45 · `900`:410 |
| `atCands` | `085_mirar_con_atencion.js` | 13 | `106`:201 · `126`:43 · `127`:121 · `133`:29 · `137`:46 · `146`:16 · `173`:21 · `197`:10 · `197`:16 · `214`:127 · `218`:49 · `248`:20 · `504`:228 |
| `destTrees` | `013_destinos_nuevos_grecia_italia_hispania.js` | 13 | `125`:39 · `222`:53 · `467`:68 · `468`:66 · `469`:57 · `470`:78 · `471`:62 · `473`:54 · `475`:62 · `476`:67 · `479`:94 · `504`:104 · `900`:412 |
| `updateSky` | `003_escena.js` | 12 | `089`:6 · `090`:91 · `123`:74 · `207`:18 · `208`:209 · `212`:34 · `231`:76 · `275`:40 · `295`:331 · `333`:34 · `503`:25 · `533`:18 |
| `defineRomaDests` | `028_roma.js` | 11 | `467`:61 · `468`:51 · `470`:60 · `473`:40 · `475`:49 · `476`:53 · `479`:79 · `487`:45 · `488`:50 · `489`:51 · `499`:43 |
| `renderOpts` | `015_dialogo.js` | 11 | `151`:23 · `166`:27 · `170`:37 · `175`:45 · `175`:79 · `335`:139 · `437`:86 · `507`:313 · `530`:65 · `550`:161 · `551`:110 |
| `accMenu` | `099_para_aprender_y_ensenar.js` | 10 | `148`:150 · `151`:78 · `180`:60 · `189`:39 · `191`:14 · `200`:58 · `274`:102 · `279`:98 · `386`:21 · `430`:33 |
| `sail` | `016_viajes_en_barco.js` | 10 | `090`:100 · `091`:35 · `099`:113 · `151`:59 · `257`:35 · `260`:81 · `271`:55 · `421`:10 · `498`:82 · `501`:169 |
| `bpMake` | `184_personajes_blender.js` | 9 | `186`:68 · `196`:42 · `214`:66 · `218`:17 · `221`:55 · `233`:86 · `233`:88 · `269`:40 · `308`:50 |
| `dzReport` | `151_diez_ideas.js` | 9 | `154`:17 · `158`:43 · `162`:10 · `166`:44 · `169`:18 · `180`:27 · `192`:62 · `428`:105 · `510`:139 |
| `bpKind` | `184_personajes_blender.js` | 8 | `196`:16 · `196`:41 · `196`:69 · `218`:11 · `233`:87 · `308`:41 · `322`:14 · `339`:84 |
| `placeCamera` | `040_caballo.js` | 8 | `227`:117 · `337`:153 · `338`:43 · `414`:121 · `439`:145 · `440`:98 · `502`:67 · `523`:234 |
| `readSign` | `015_dialogo.js` | 8 | `190`:53 · `192`:57 · `202`:62 · `492`:32 · `493`:29 · `494`:80 · `495`:82 · `497`:111 |
| `fareOf` | `016_viajes_en_barco.js` | 7 | `052`:510 · `090`:103 · `091`:52 · `097`:70 · `202`:60 · `235`:103 · `553`:59 |
| `fxJournal` | `053_forastero_a.js` | 7 | `083`:37 · `545`:276 · `548`:42 · `550`:165 · `551`:115 · `552`:72 · `553`:60 |
| `int2Room` | `204_puertas_a_interiores.js` | 7 | `206`:52 · `208`:27 · `210`:39 · `214`:29 · `217`:86 · `436`:40 · `545`:341 |
| `interact` | `042_entrada.js` | 7 | `127`:138 · `168`:44 · `175`:64 · `248`:18 · `271`:20 · `338`:40 · `497`:110 |
| `jmDlg` | `211_jugar_mas.js` | 7 | `335`:104 · `520`:30 · `521`:138 · `525`:196 · `538`:183 · `550`:164 · `551`:114 |
| `legStart` | `210_mas_leyendas.js` | 7 | `237`:92 · `240`:58 · `253`:32 · `254`:121 · `280`:195 · `290`:111 · `545`:369 |
| `startGame` | `899_empezar_y_carga.js` | 7 | `219`:231 · `227`:156 · `491`:51 · `511`:40 · `516`:34 · `529`:109 · `545`:275 |
| `updateStats` | `014_hud.js` | 7 | `077`:78 · `199`:35 · `229`:55 · `276`:101 · `530`:75 · `552`:70 · `553`:55 |
| `closeDialog` | `015_dialogo.js` | 6 | `080`:145 · `322`:34 · `335`:186 · `538`:184 · `550`:163 · `551`:113 |
| `eduEntries` | `099_para_aprender_y_ensenar.js` | 6 | `100`:134 · `101`:71 · `102`:27 · `105`:504 · `106`:197 · `335`:183 |
| `gfTick` | `062_game_feel.js` | 6 | `000`:18 · `264`:115 · `274`:112 · `276`:137 · `280`:265 · `281`:76 |
| `int2Enter` | `204_puertas_a_interiores.js` | 6 | `210`:19 · `240`:34 · `253`:58 · `254`:136 · `336`:94 · `545`:342 |
| `pdData` | `162_panel_docente.js` | 6 | `166`:46 · `169`:21 · `180`:28 · `343`:184 · `428`:104 · `510`:138 |
| `toast` | `014_hud.js` | 6 | `120`:132 · `128`:68 · `173`:8 · `200`:37 · `226`:113 · `529`:102 |
| `answer` | `015_dialogo.js` | 5 | `091`:38 · `092`:46 · `148`:58 · `154`:11 · `180`:22 |
| `checkZone` | `014_hud.js` | 5 | `105`:502 · `204`:196 · `275`:62 · `289`:207 · `900`:310 |
| `chunked` | `005_modelos_de_blender.js` | 5 | `155`:21 · `182`:51 · `182`:97 · `183`:58 · `215`:13 |
| `drawCompass` | `014_hud.js` | 5 | `218`:27 · `225`:219 · `226`:110 · `361`:18 · `371`:16 |
| `guideTarget` | `014_hud.js` | 5 | `205`:173 · `229`:54 · `530`:76 · `552`:69 · `553`:56 |
| `hogarAct` | `052_las_nueve_musas_mnemosine_y.js` | 5 | `252`:86 · `257`:120 · `271`:49 · `327`:17 · `328`:33 |
| `jump` | `042_entrada.js` | 5 | `174`:35 · `253`:43 · `337`:33 · `523`:233 · `525`:193 |
| `legWin` | `210_mas_leyendas.js` | 5 | `240`:71 · `253`:49 · `254`:127 · `280`:202 · `290`:93 |
| `pdRender` | `162_panel_docente.js` | 5 | `169`:23 · `180`:29 · `343`:185 · `428`:108 · `510`:141 |
| `placeNPCs` | `011_construccion_del_mundo.js` | 5 | `447`:92 · `459`:240 · `544`:100 · `550`:158 · `900`:398 |
| `regionName` | `052_las_nueve_musas_mnemosine_y.js` | 5 | `082`:49 · `084`:9 · `105`:503 · `275`:63 · `900`:311 |
| `wxSpeed` | `090_el_tiempo.js` | 5 | `091`:31 · `097`:69 · `298`:66 · `520`:28 · `526`:76 |
| `applyFlats` | `001_terreno.js` | 4 | `146`:60 · `185`:64 · `508`:13 · `900`:367 |
| `aqStep` | `189_calidad_automatica.js` | 4 | `331`:46 · `341`:207 · `396`:37 · `400`:49 |
| `bpTick` | `184_personajes_blender.js` | 4 | `214`:119 · `217`:33 · `370`:53 · `405`:11 |
| `buildTerrain` | `006_murallas_circuito_de_temistocles_reconstruido.js` | 4 | `161`:33 · `273`:55 · `274`:35 · `900`:388 |
| `chooseMode` | `900_creta_y_arranque.js` | 4 | `147`:61 · `225`:221 · `232`:17 · `243`:17 |
| `epiEnd` | `038_esferas_de_sueno.js` | 4 | `331`:33 · `332`:133 · `334`:176 · `542`:48 |
| `findFocus` | `042_entrada.js` | 4 | `218`:25 · `248`:16 · `338`:30 · `497`:106 |
| `frame` | `043_bucle.js` | 4 | `219`:9 · `359`:22 · `396`:18 · `537`:36 |
| `fxEpi` | `053_forastero_a.js` | 4 | `494`:81 · `497`:114 · `530`:86 · `553`:62 |
| `hbRender` | `087_la_barra_de_objetos_como.js` | 4 | `091`:57 · `097`:66 · `225`:217 · `450`:5 |
| `int2Leave` | `204_puertas_a_interiores.js` | 4 | `254`:138 · `290`:94 · `336`:95 · `545`:359 |
| `islandBase` | `011_construccion_del_mundo.js` | 4 | `188`:29 · `282`:25 · `283`:13 · `460`:14 |
| `legHurt` | `210_mas_leyendas.js` | 4 | `253`:30 · `254`:123 · `280`:209 · `290`:110 |
| `makePerson` | `009_personas.js` | 4 | `116`:318 · `184`:12 · `186`:81 · `341`:97 |
| `metActions` | `276_metas.js` | 4 | `280`:263 · `332`:158 · `334`:183 · `343`:191 |
| `miFinish` | `303_misiones_motor.js` | 4 | `493`:31 · `497`:112 · `544`:102 · `552`:65 |
| `personWalk` | `052_las_nueve_musas_mnemosine_y.js` | 4 | `129`:80 · `146`:162 · `184`:55 · `319`:36 |
| `phShot` | `086_el_anfiteatro_flavio_por_dentro.js` | 4 | `211`:48 · `213`:113 · `230`:51 · `433`:80 |
| `romaNPCs` | `030_roma.js` | 4 | `446`:69 · `447`:97 · `459`:241 · `551`:108 |
| `rtoMenu` | `518_ritmo_y_retos.js` | 4 | `520`:30 · `522`:164 · `523`:238 · `525`:196 |
| `toggleTorch` | `040_caballo.js` | 4 | `090`:85 · `091`:8 · `491`:52 · `526`:124 |
| `updateTorch` | `040_caballo.js` | 4 | `090`:89 · `201`:57 · `202`:63 · `524`:128 |
| `viajeHTML` | `134_tu_viaje_poco_a_poco.js` | 4 | `238`:35 · `494`:83 · `495`:85 · `506`:230 |
| `accApply` | `099_para_aprender_y_ensenar.js` | 3 | `189`:44 · `258`:17 · `309`:23 |
| `atGround` | `127_mirar_con_atencion_3.js` | 3 | `146`:30 · `281`:103 · `504`:230 |
| `atTick` | `085_mirar_con_atencion.js` | 3 | `100`:159 · `134`:27 · `281`:63 |
| `betterTrees` | `052_las_nueve_musas_mnemosine_y.js` | 3 | `159`:60 · `183`:49 · `531`:24 |
| `bp1Mat` | `269_figuras_optimizadas.js` | 3 | `322`:21 · `339`:38 · `345`:156 |
| `bpConv` | `196_multitudes_con_modelos.js` | 3 | `196`:78 · `218`:20 · `320`:115 |
| `bpSwap` | `184_personajes_blender.js` | 3 | `196`:28 · `308`:20 · `339`:85 |
| `buildSimple` | `012_escenarios_cuadrados.js` | 3 | `469`:45 · `471`:51 · `900`:409 |
| `cullRegister` | `113_templos_por_dentro.js` | 3 | `258`:16 · `274`:61 · `279`:74 |
| `cyPay` | `096_la_ciudad_mas_viva.js` | 3 | `327`:13 · `329`:52 · `332`:143 |
| `drawMap` | `020_plano.js` | 3 | `151`:12 · `434`:30 · `452`:48 |
| `entablature` | `007_campos_del_atica_y_de.js` | 3 | `182`:12 · `193`:17 · `265`:28 |
| `finishColumns` | `007_campos_del_atica_y_de.js` | 3 | `113`:122 · `193`:46 · `900`:395 |
| `fireStart` | `175_actividades_dinamicas.js` | 3 | `180`:65 · `218`:85 · `529`:105 |
| `floorAt` | `001_terreno.js` | 3 | `105`:501 · `545`:238 · `900`:308 |
| `fxNostosOk` | `053_forastero_a.js` | 3 | `494`:82 · `530`:85 · `553`:61 |
| `gdTick` | `115_rutinas_y_sonido_por_zonas.js` | 3 | `203`:73 · `206`:31 · `504`:174 |
| `gmRender` | `068_menu_del_juego.js` | 3 | `134`:47 · `278`:66 · `530`:83 |
| `gsTick` | `128_gestos.js` | 3 | `128`:56 · `128`:110 · `129`:47 |
| `hbBolsa` | `087_la_barra_de_objetos_como.js` | 3 | `097`:80 · `525`:61 · `526`:180 |
| `heldModel` | `201_objeto_en_la_mano.js` | 3 | `205`:164 · `349`:60 · `524`:108 |
| `honParts` | `158_honra.js` | 3 | `276`:32 · `280`:247 · `281`:65 |
| `isFree` | `013_destinos_nuevos_grecia_italia_hispania.js` | 3 | `341`:201 · `481`:65 · `514`:47 |
| `jpBuild2` | `324_inscripciones_y_atletismo.js` | 3 | `332`:178 · `334`:188 · `343`:205 |
| `leyTick` | `208_portal_de_las_leyendas.js` | 3 | `210`:103 · `237`:74 · `280`:225 |
| `mgPay` | `177_oficios.js` | 3 | `179`:39 · `211`:47 · `213`:108 |
| `newDay` | `014_hud.js` | 3 | `090`:110 · `202`:61 · `337`:126 |
| `npbAnim` | `186_caras_cuerpos_y_estatuas.js` | 3 | `279`:64 · `308`:37 · `524`:127 |
| `openMap` | `020_plano.js` | 3 | `154`:12 · `343`:139 · `430`:74 |
| `phToggle` | `086_el_anfiteatro_flavio_por_dentro.js` | 3 | `089`:39 · `134`:25 · `211`:114 |
| `placeModules` | `005_modelos_de_blender.js` | 3 | `264`:88 · `342`:112 · `504`:105 |
| `profeOpen` | `052_las_nueve_musas_mnemosine_y.js` | 3 | `162`:32 · `180`:41 · `513`:18 |
| `qAdd` | `048_cualidades_del_personaje_y_amistades.js` | 3 | `337`:119 · `442`:106 · `454`:164 |
| `qcSetup` | `082_canteras_y_pigmentos.js` | 3 | `349`:188 · `431`:32 · `900`:352 |
| `renderJournal` | `019_biblioteca.js` | 3 | `434`:80 · `515`:162 · `537`:74 |
| `rndMeasure` | `219_prueba_de_rendimiento.js` | 3 | `350`:35 · `435`:30 · `435`:32 |
| `swAction` | `105_mar_abierto.js` | 3 | `106`:93 · `288`:266 · `289`:174 |
| `swTick` | `105_mar_abierto.js` | 3 | `106`:100 · `288`:264 · `289`:171 |
| `temple` | `008_edificios.js` | 3 | `234`:24 · `272`:52 · `436`:43 |
| `terrainH` | `001_terreno.js` | 3 | `233`:97 · `514`:46 · `900`:309 |
| `thfSpawn` | `174_movimiento_dinamico.js` | 3 | `180`:66 · `521`:116 · `539`:52 |
| `treesGLB` | `005_modelos_de_blender.js` | 3 | `126`:11 · `155`:23 · `440`:101 |
| `trPrice` | `099_para_aprender_y_ensenar.js` | 3 | `211`:52 · `257`:20 · `271`:16 |
| `tutStart` | `049_discipulos.js` | 3 | `157`:88 · `227`:152 · `529`:96 |
| `animal` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `093`:23 · `198`:26 |
| `atDescOf` | `103_mirar_con_atencion.js` | 2 | `103`:33 · `103`:48 |
| `athensDecor` | `034_atenas.js` | 2 | `318`:87 · `900`:368 |
| `atShow` | `085_mirar_con_atencion.js` | 2 | `100`:158 · `134`:26 |
| `boatExit` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `105`:500 · `523`:232 |
| `boatTick` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `105`:499 · `523`:231 |
| `bp1Make` | `269_figuras_optimizadas.js` | 2 | `321`:20 · `536`:154 |
| `buildAvatar` | `040_caballo.js` | 2 | `101`:52 · `900`:372 |
| `buildDaedalus` | `047_dedalo_encerrado_en_su_propio.js` | 2 | `247`:42 · `900`:327 |
| `buildGeoGR` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `125`:11 · `900`:373 |
| `buildSpheres` | `038_esferas_de_sueno.js` | 2 | `345`:354 · `900`:331 |
| `buildWalls` | `011_construccion_del_mundo.js` | 2 | `531`:69 · `900`:392 |
| `bwSteps` | `011_construccion_del_mundo.js` | 2 | `313`:6 · `514`:243 |
| `clsPick` | `414_modo_clase.js` | 2 | `428`:88 · `510`:135 |
| `colSetup` | `086_el_anfiteatro_flavio_por_dentro.js` | 2 | `120`:138 · `900`:366 |
| `dcK` | `291_optimizacion_4.js` | 2 | `294`:37 · `309`:26 |
| `definePlaces` | `011_construccion_del_mundo.js` | 2 | `284`:21 · `900`:393 |
| `destHouses` | `013_destinos_nuevos_grecia_italia_hispania.js` | 2 | `291`:99 · `900`:411 |
| `dsgStart` | `359_desglose_del_fotograma.js` | 2 | `376`:14 · `490`:9 |
| `eduReport` | `099_para_aprender_y_ensenar.js` | 2 | `106`:216 · `111`:140 |
| `egxSetup` | `060_egipto_2.js` | 2 | `140`:98 · `900`:336 |
| `epiReward` | `038_esferas_de_sueno.js` | 2 | `300`:55 · `548`:41 |
| `faunaTalk` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `098`:11 · `455`:160 |
| `fxOpts` | `053_forastero_a.js` | 2 | `552`:59 · `553`:50 |
| `gdCell` | `115_rutinas_y_sonido_por_zonas.js` | 2 | `504`:170 · `545`:236 |
| `gf6Menu` | `337_game_feel_6.js` | 2 | `338`:94 · `439`:41 |
| `gfLand` | `062_game_feel.js` | 2 | `337`:35 · `338`:42 |
| `glbPart` | `005_modelos_de_blender.js` | 2 | `128`:139 · `176`:7 |
| `gsRest` | `128_gestos.js` | 2 | `128`:107 · `129`:84 |
| `gsRig` | `128_gestos.js` | 2 | `128`:105 · `129`:82 |
| `hbIcon` | `087_la_barra_de_objetos_como.js` | 2 | `097`:15 · `349`:59 |
| `hbOdre` | `087_la_barra_de_objetos_como.js` | 2 | `090`:115 · `091`:29 |
| `hbSelect` | `087_la_barra_de_objetos_como.js` | 2 | `218`:32 · `524`:236 |
| `hbSetup` | `087_la_barra_de_objetos_como.js` | 2 | `120`:108 · `900`:340 |
| `hbStrigil` | `087_la_barra_de_objetos_como.js` | 2 | `097`:71 · `440`:157 |
| `hbTablilla` | `087_la_barra_de_objetos_como.js` | 2 | `091`:42 · `097`:100 |
| `impTick` | `259_optimizacion.js` | 2 | `270`:18 · `339`:152 |
| `infAct` | `072_misiones_finales_de_las_cualidades.js` | 2 | `085`:52 · `097`:98 |
| `introStep2` | `147_presentacion.js` | 2 | `219`:205 · `516`:31 |
| `jmEvTick` | `211_jugar_mas.js` | 2 | `514`:256 · `516`:91 |
| `labelSprite` | `009_personas.js` | 2 | `279`:19 · `309`:67 |
| `ldRun` | `899_empezar_y_carga.js` | 2 | `161`:28 · `508`:17 |
| `legChoose` | `210_mas_leyendas.js` | 2 | `237`:20 · `240`:22 |
| `legLose` | `210_mas_leyendas.js` | 2 | `253`:52 · `254`:132 |
| `leyHud` | `208_portal_de_las_leyendas.js` | 2 | `254`:133 · `280`:210 |
| `loadModels` | `005_modelos_de_blender.js` | 2 | `264`:28 · `900`:404 |
| `lrnSummary` | `148_aprender.js` | 2 | `151`:41 · `154`:25 |
| `lySet` | `291_optimizacion_4.js` | 2 | `362`:78 · `423`:18 |
| `mfx` | `181_materiales.js` | 2 | `436`:16 · `457`:74 |
| `mg6Build` | `341_optimizacion_6.js` | 2 | `383`:67 · `393`:33 |
| `moBeacon` | `226_momentos.js` | 2 | `235`:60 · `439`:64 |
| `momento` | `226_momentos.js` | 2 | `235`:61 · `337`:121 |
| `mtPathAsk` | `092_ayuda_sin_llevar_de_la.js` | 2 | `514`:257 · `545`:387 |
| `natAct` | `093_la_naturaleza_entre_las_ciudades.js` | 2 | `093`:227 · `097`:89 |
| `natNote` | `326_naturalista.js` | 2 | `334`:175 · `337`:133 |
| `natSetup` | `093_la_naturaleza_entre_las_ciudades.js` | 2 | `093`:228 · `900`:347 |
| `netList` | `045_modo_libre_en_linea_hasta.js` | 2 | `171`:49 · `180`:53 |
| `netPresence` | `045_modo_libre_en_linea_hasta.js` | 2 | `211`:117 · `213`:151 |
| `npbTick` | `186_caras_cuerpos_y_estatuas.js` | 2 | `279`:62 · `308`:31 |
| `npcStep` | `120_el_oscuro.js` | 2 | `319`:37 · `366`:15 |
| `objZurron` | `097_el_zurron_y_los_objetos.js` | 2 | `524`:240 · `526`:179 |
| `openSphere` | `038_esferas_de_sueno.js` | 2 | `330`:184 · `548`:34 |
| `pjDlg` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `227`:148 · `529`:107 |
| `pjGreet` | `052_las_nueve_musas_mnemosine_y.js` | 2 | `129`:79 · `277`:25 |
| `playerLook` | `040_caballo.js` | 2 | `076`:139 · `101`:50 |
| `premHTML` | `252_premios_leyendas.js` | 2 | `253`:63 · `280`:258 |
| `progAct` | `076_progresion.js` | 2 | `083`:82 · `090`:105 |
| `pvStart` | `322_personas_vivas.js` | 2 | `339`:54 · `345`:166 |
| `rdAct` | `095_los_caminos_mas_vivos.js` | 2 | `095`:70 · `098`:81 |
| `rkCliffs` | `206_rocas_escaneadas.js` | 2 | `514`:49 · `545`:235 |
| `rndReport` | `219_prueba_de_rendimiento.js` | 2 | `348`:65 · `350`:48 |
| `rwDiscover` | `077_game_feel_3.js` | 2 | `226`:119 · `337`:120 |
| `sfxCoin` | `004_sonido_sintesis_sin_archivos.js` | 2 | `077`:24 · `337`:122 |
| `spMenu` | `088_los_espiritus.js` | 2 | `090`:113 · `091`:54 |
| `sqMount` | `012_escenarios_cuadrados.js` | 2 | `273`:45 · `545`:41 |
| `swLand` | `105_mar_abierto.js` | 2 | `106`:81 · `288`:276 |
| `swRow` | `105_mar_abierto.js` | 2 | `106`:97 · `288`:245 |
| `terrainMat` | `036_acabado.js` | 2 | `273`:77 · `457`:69 |
| `tryMove` | `043_bucle.js` | 2 | `168`:43 · `525`:192 |
| `usoMira` | `524_objetos_que_se_usan.js` | 2 | `525`:161 · `526`:153 |
| `usoModelo` | `524_objetos_que_se_usan.js` | 2 | `525`:58 · `526`:23 |
| `vtProbe` | `168_saltar_muretes.js` | 2 | `174`:29 · `520`:25 |
| `vtTick` | `168_saltar_muretes.js` | 2 | `174`:31 · `520`:26 |
| `wxTick` | `090_el_tiempo.js` | 2 | `097`:68 · `204`:191 |
| `x4Btn` | `229_jugabilidad_4.js` | 2 | `276`:106 · `276`:127 |
| `abrHallazgo` | `525_objetos_que_abren_caminos.js` | 1 | `526`:138 |
| `abrMonta` | `525_objetos_que_abren_caminos.js` | 1 | `526`:141 |
| `abTBTick` | `203_arbustos_de_detalle.js` | 1 | `406`:13 |
| `accSave` | `099_para_aprender_y_ensenar.js` | 1 | `154`:31 |
| `accSpeak` | `099_para_aprender_y_ensenar.js` | 1 | `160`:15 |
| `acroteria` | `008_edificios.js` | 1 | `265`:17 |
| `acxHud` | `516_dos_ritmos_y_accion.js` | 1 | `521`:137 |
| `addRiver` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `188`:62 |
| `albPotter` | `329_albumes.js` | 1 | `332`:40 |
| `amb2Setup` | `104_ambientacion_2.js` | 1 | `900`:318 |
| `ambAct` | `102_ambientacion.js` | 1 | `150`:18 |
| `ambSetup` | `102_ambientacion.js` | 1 | `900`:319 |
| `amTalk` | `149_atenea_minerva.js` | 1 | `160`:28 |
| `animalGLB` | `011_construccion_del_mundo.js` | 1 | `198`:24 |
| `aqApply` | `189_calidad_automatica.js` | 1 | `515`:142 |
| `aqBase` | `189_calidad_automatica.js` | 1 | `515`:138 |
| `artPerson` | `073_artistas_del_386_a_c.js` | 1 | `100`:141 |
| `artSetup` | `073_artistas_del_386_a_c.js` | 1 | `900`:320 |
| `asEnd` | `152_asamblea_senado.js` | 1 | `170`:21 |
| `atalSetup` | `071_atalanta_atenas_y_camila_roma.js` | 1 | `900`:321 |
| `atCardShow` | `085_mirar_con_atencion.js` | 1 | `281`:23 |
| `atDone` | `299_atletas_y_juegos.js` | 1 | `299`:178 |
| `atGlowSet` | `100_paredes_solidas_en_todos_los.js` | 1 | `103`:19 |
| `atPick` | `085_mirar_con_atencion.js` | 1 | `127`:85 |
| `atUpdate` | `085_mirar_con_atencion.js` | 1 | `100`:157 |
| `avnModel` | `242_aves_nuevas.js` | 1 | `351`:52 |
| `bark` | `015_dialogo.js` | 1 | `345`:337 |
| `bioOf` | `222_biomas.js` | 1 | `466`:140 |
| `birdMesh` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `242`:22 |
| `bp1Budget` | `269_figuras_optimizadas.js` | 1 | `321`:10 |
| `bp1Convert` | `269_figuras_optimizadas.js` | 1 | `308`:53 |
| `bpBytes` | `184_personajes_blender.js` | 1 | `259`:114 |
| `bpCrowds` | `196_multitudes_con_modelos.js` | 1 | `196`:46 |
| `bpLod` | `184_personajes_blender.js` | 1 | `245`:13 |
| `bpSetup` | `184_personajes_blender.js` | 1 | `186`:127 |
| `buildAcropolis` | `011_construccion_del_mundo.js` | 1 | `900`:369 |
| `buildAgora` | `011_construccion_del_mundo.js` | 1 | `900`:370 |
| `buildAthensSchools` | `033_escuelas_y_clases_atenas_y.js` | 1 | `900`:371 |
| `buildBarco` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:322 |
| `buildBirds` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:323 |
| `buildCarters` | `051_conversaciones_que_se_oyen_por.js` | 1 | `900`:324 |
| `buildCasa` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:325 |
| `buildConvs` | `051_conversaciones_que_se_oyen_por.js` | 1 | `900`:326 |
| `buildFauna` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:328 |
| `buildGods` | `041_dioses.js` | 1 | `900`:374 |
| `buildHandTorch` | `040_caballo.js` | 1 | `900`:329 |
| `buildHarbor` | `012_escenarios_cuadrados.js` | 1 | `900`:375 |
| `buildHouses` | `011_construccion_del_mundo.js` | 1 | `900`:376 |
| `buildInf` | `255_inframundo.js` | 1 | `295`:326 |
| `buildIslands` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:377 |
| `buildKerameikos` | `011_construccion_del_mundo.js` | 1 | `900`:378 |
| `buildKnossosDream` | `038_esferas_de_sueno.js` | 1 | `297`:169 |
| `buildLandRoute` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:379 |
| `buildMount` | `040_caballo.js` | 1 | `900`:380 |
| `buildMusas` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:330 |
| `buildMyHouse` | `039_tu_casa_atenas.js` | 1 | `900`:381 |
| `buildOutskirts` | `011_construccion_del_mundo.js` | 1 | `900`:382 |
| `buildPerformers` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:383 |
| `buildPort` | `012_escenarios_cuadrados.js` | 1 | `900`:408 |
| `buildRaphaelHall` | `037_la_escuela_de_atenas_de.js` | 1 | `900`:384 |
| `buildRome` | `029_roma.js` | 1 | `900`:385 |
| `buildSocial` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:386 |
| `buildSouthSlope` | `011_construccion_del_mundo.js` | 1 | `900`:387 |
| `buildSparta` | `035_esparta_386_a_c_y.js` | 1 | `310`:11 |
| `buildThebes` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `307`:39 |
| `buildTorches` | `011_construccion_del_mundo.js` | 1 | `900`:389 |
| `buildTour` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:332 |
| `buildTrees` | `011_construccion_del_mundo.js` | 1 | `900`:390 |
| `buildTucGR` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:391 |
| `buildWorld` | `011_construccion_del_mundo.js` | 1 | `900`:403 |
| `c21Rocks` | `218_correcciones_video_21_11.js` | 1 | `406`:15 |
| `casaTravel` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `445`:139 |
| `cb3Report` | `311_chromebook_3.js` | 1 | `311`:96 |
| `circStart` | `175_actividades_dinamicas.js` | 1 | `523`:235 |
| `clearActors` | `044_modo_historia.js` | 1 | `542`:47 |
| `clsEnd` | `414_modo_clase.js` | 1 | `428`:41 |
| `clsScene` | `414_modo_clase.js` | 1 | `510`:32 |
| `clsStart` | `414_modo_clase.js` | 1 | `428`:38 |
| `coinEl` | `199_moneda_en_pantalla.js` | 1 | `225`:216 |
| `colsTick` | `?` | 1 | `193`:47 |
| `corSig` | `530_el_cordel.js` | 1 | `553`:54 |
| `courtyardHouse` | `011_construccion_del_mundo.js` | 1 | `233`:47 |
| `cullTick` | `113_templos_por_dentro.js` | 1 | `319`:11 |
| `cvaMira` | `545_cuevas.js` | 1 | `552`:62 |
| `cvSetup` | `083_el_camino_del_forastero.js` | 1 | `900`:333 |
| `cyAct` | `096_la_ciudad_mas_viva.js` | 1 | `097`:102 |
| `cySetup` | `096_la_ciudad_mas_viva.js` | 1 | `900`:334 |
| `czAdd` | `220_cazar_fallos.js` | 1 | `537`:37 |
| `daedalusTalk` | `047_dedalo_encerrado_en_su_propio.js` | 1 | `240`:36 |
| `daysOf` | `016_viajes_en_barco.js` | 1 | `501`:168 |
| `dcPre` | `291_optimizacion_4.js` | 1 | `385`:12 |
| `decoOpen` | `257_jugabilidad_7.js` | 1 | `445`:138 |
| `decoVisit` | `257_jugabilidad_7.js` | 1 | `445`:140 |
| `decRun` | `493_piloto_norte.js` | 1 | `497`:113 |
| `defineMainlandLayout` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `307`:26 |
| `defineRiversGR` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `900`:394 |
| `delfosPlus` | `069_delfos_y_las_termopilas_ampliados.js` | 1 | `900`:335 |
| `dlvPutPor` | `335_dialogos_vivos.js` | 1 | `345`:339 |
| `dogMake` | `179_coleccionar.js` | 1 | `257`:169 |
| `dogTalk` | `062_game_feel.js` | 1 | `455`:157 |
| `dogTick` | `179_coleccionar.js` | 1 | `216`:139 |
| `drawMini` | `040_caballo.js` | 1 | `361`:19 |
| `dsgStop` | `359_desglose_del_fotograma.js` | 1 | `490`:10 |
| `dvAirMax` | `289_buceo_2.js` | 1 | `289`:154 |
| `dvHud` | `288_buceo.js` | 1 | `289`:177 |
| `dzCivicTick` | `151_diez_ideas.js` | 1 | `542`:46 |
| `eaqErr` | `515_acuarela.js` | 1 | `554`:20 |
| `eaqPon` | `515_acuarela.js` | 1 | `554`:20 |
| `eduCodex` | `099_para_aprender_y_ensenar.js` | 1 | `495`:84 |
| `eduTeacher` | `099_para_aprender_y_ensenar.js` | 1 | `111`:144 |
| `eduTrade` | `099_para_aprender_y_ensenar.js` | 1 | `257`:33 |
| `egFields` | `060_egipto_2.js` | 1 | `282`:33 |
| `egxAct` | `060_egipto_2.js` | 1 | `103`:15 |
| `egxObj` | `060_egipto_2.js` | 1 | `085`:6 |
| `enmGana` | `517_encuentros_en_marcha.js` | 1 | `519`:173 |
| `epiBeat` | `038_esferas_de_sueno.js` | 1 | `331`:27 |
| `epiStart` | `038_esferas_de_sueno.js` | 1 | `333`:32 |
| `epiTick` | `038_esferas_de_sueno.js` | 1 | `548`:18 |
| `evCrowd` | `014_hud.js` | 1 | `542`:44 |
| `evTick` | `?` | 1 | `194`:104 |
| `f0Table` | `350_medir_bien.js` | 1 | `359`:243 |
| `faceTick` | `128_gestos.js` | 1 | `129`:55 |
| `fareOf0` | `016_viajes_en_barco.js` | 1 | `501`:167 |
| `farmAct` | `066_la_granja.js` | 1 | `099`:147 |
| `farmDay` | `066_la_granja.js` | 1 | `099`:139 |
| `farmOfferSetup` | `066_la_granja.js` | 1 | `900`:337 |
| `farmRain` | `066_la_granja.js` | 1 | `090`:107 |
| `farmSetup` | `066_la_granja.js` | 1 | `900`:338 |
| `faunaAdd` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `272`:26 |
| `faunaTick` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `205`:176 |
| `festOfDay` | `050_calendario_de_fiestas.js` | 1 | `055`:44 |
| `ffBuild` | `341_optimizacion_6.js` | 1 | `389`:61 |
| `ffFarMake` | `341_optimizacion_6.js` | 1 | `389`:63 |
| `ffList` | `341_optimizacion_6.js` | 1 | `389`:66 |
| `ffMat` | `341_optimizacion_6.js` | 1 | `342`:27 |
| `ffParts` | `341_optimizacion_6.js` | 1 | `541`:70 |
| `ffStale` | `341_optimizacion_6.js` | 1 | `389`:62 |
| `figApply` | `183_ropa_y_figura.js` | 1 | `241`:13 |
| `finishRoofs` | `008_edificios.js` | 1 | `900`:396 |
| `finSetup` | `072_misiones_finales_de_las_cualidades.js` | 1 | `900`:339 |
| `flDist` | `340_figuras_lejanas.js` | 1 | `365`:25 |
| `fljSlice` | `404_fondo_lejano.js` | 1 | `424`:15 |
| `fljVis` | `404_fondo_lejano.js` | 1 | `424`:14 |
| `fpcDecide` | `396_ritmo_estable.js` | 1 | `408`:22 |
| `friendMenu` | `048_cualidades_del_personaje_y_amistades.js` | 1 | `544`:101 |
| `fxCuadTxt` | `053_forastero_a.js` | 1 | `192`:63 |
| `fxRostral` | `173_arreglos_video.js` | 1 | `173`:38 |
| `g4Grade` | `231_graficos_4.js` | 1 | `232`:66 |
| `g4Pigeons` | `231_graficos_4.js` | 1 | `365`:28 |
| `g4Puddles` | `231_graficos_4.js` | 1 | `365`:30 |
| `g4Smoke` | `231_graficos_4.js` | 1 | `365`:29 |
| `g5Sparrow` | `236_graficos_5.js` | 1 | `242`:37 |
| `g5Sparrows` | `236_graficos_5.js` | 1 | `319`:33 |
| `g5Tick` | `236_graficos_5.js` | 1 | `242`:38 |
| `gateTravel` | `012_escenarios_cuadrados.js` | 1 | `091`:36 |
| `gf6Wave` | `337_game_feel_6.js` | 1 | `441`:215 |
| `gf7WetLook` | `338_game_feel_7.js` | 1 | `440`:156 |
| `gfHooksRun` | `000_planificador.js` | 1 | `392`:49 |
| `gfSeal` | `128_gestos.js` | 1 | `500`:75 |
| `gfxRender` | `086_el_anfiteatro_flavio_por_dentro.js` | 1 | `435`:46 |
| `glossScan` | `039_tu_casa_atenas.js` | 1 | `335`:166 |
| `grCell` | `156_hierba.js` | 1 | `504`:168 |
| `grgBuild` | `156_hierba.js` | 1 | `504`:169 |
| `grPal` | `156_hierba.js` | 1 | `504`:166 |
| `grTick` | `156_hierba.js` | 1 | `156`:91 |
| `gsApply` | `128_gestos.js` | 1 | `128`:108 |
| `gsSet` | `128_gestos.js` | 1 | `128`:106 |
| `hbAddCnt` | `097_el_zurron_y_los_objetos.js` | 1 | `338`:35 |
| `hbNearWater` | `087_la_barra_de_objetos_como.js` | 1 | `545`:390 |
| `hbUse` | `087_la_barra_de_objetos_como.js` | 1 | `524`:237 |
| `hdAct` | `084_el_hades_griego.js` | 1 | `097`:96 |
| `hdSetup` | `084_el_hades_griego.js` | 1 | `900`:341 |
| `heldUpdate` | `201_objeto_en_la_mano.js` | 1 | `524`:110 |
| `heldWant` | `201_objeto_en_la_mano.js` | 1 | `524`:109 |
| `hmBeacon` | `205_hermes_y_el_caduceo.js` | 1 | `229`:51 |
| `hmClear` | `205_hermes_y_el_caduceo.js` | 1 | `229`:52 |
| `honCheck` | `158_honra.js` | 1 | `160`:30 |
| `horaRomana` | `055_los_fastos.js` | 1 | `207`:39 |
| `horseXP` | `046_el_caballo.js` | 1 | `077`:94 |
| `hourLabel` | `003_escena.js` | 1 | `090`:97 |
| `houseApply` | `039_tu_casa_atenas.js` | 1 | `900`:397 |
| `housesGLB` | `005_modelos_de_blender.js` | 1 | `233`:23 |
| `hueBuild` | `328_casa_huerto_y_trofeos.js` | 1 | `333`:66 |
| `hueState` | `328_casa_huerto_y_trofeos.js` | 1 | `329`:54 |
| `huntTick` | `175_actividades_dinamicas.js` | 1 | `179`:40 |
| `inf2In` | `275_inframundo_2.js` | 1 | `295`:328 |
| `infBuild` | `072_misiones_finales_de_las_cualidades.js` | 1 | `085`:49 |
| `infTalk` | `255_inframundo.js` | 1 | `298`:64 |
| `int2Door` | `204_puertas_a_interiores.js` | 1 | `233`:81 |
| `int2Fade` | `204_puertas_a_interiores.js` | 1 | `336`:87 |
| `int2Setup` | `204_puertas_a_interiores.js` | 1 | `208`:17 |
| `introStep1` | `147_presentacion.js` | 1 | `516`:32 |
| `j6Fire` | `332_jugabilidad_10.js` | 1 | `498`:85 |
| `jmDone` | `211_jugar_mas.js` | 1 | `230`:76 |
| `jpEvWin` | `324_inscripciones_y_atletismo.js` | 1 | `329`:71 |
| `jpRaceEnd` | `323_juego_por_los_mapas.js` | 1 | `329`:72 |
| `jpWin` | `323_juego_por_los_mapas.js` | 1 | `329`:70 |
| `jrSetup` | `079_la_jornada_romana_a_partir.js` | 1 | `900`:342 |
| `k11FreezeTick` | `279_optimizacion_3.js` | 1 | `360`:10 |
| `k11Set` | `279_optimizacion_3.js` | 1 | `360`:31 |
| `k20Posada` | `271_jugabilidad_9.js` | 1 | `539`:48 |
| `k7TradeExtra` | `257_jugabilidad_7.js` | 1 | `271`:17 |
| `k8On` | `258_equipos_modestos.js` | 1 | `274`:65 |
| `k9Apply` | `274_optimizacion_chromebook.js` | 1 | `319`:24 |
| `k9Bench` | `274_optimizacion_chromebook.js` | 1 | `294`:39 |
| `k9LiteScan` | `274_optimizacion_chromebook.js` | 1 | `319`:19 |
| `k9Report` | `274_optimizacion_chromebook.js` | 1 | `279`:81 |
| `k9ReportOpen` | `274_optimizacion_chromebook.js` | 1 | `279`:84 |
| `k9Tier` | `274_optimizacion_chromebook.js` | 1 | `386`:13 |
| `l10Px` | `404_fondo_lejano.js` | 1 | `411`:24 |
| `legBlock` | `210_mas_leyendas.js` | 1 | `280`:214 |
| `legShieldTick` | `210_mas_leyendas.js` | 1 | `280`:213 |
| `legTick` | `210_mas_leyendas.js` | 1 | `280`:206 |
| `legTouchBtns` | `210_mas_leyendas.js` | 1 | `237`:71 |
| `leyAddHead` | `208_portal_de_las_leyendas.js` | 1 | `280`:224 |
| `leySfx` | `208_portal_de_las_leyendas.js` | 1 | `211`:49 |
| `leyStart` | `208_portal_de_las_leyendas.js` | 1 | `280`:219 |
| `leyWin` | `208_portal_de_las_leyendas.js` | 1 | `280`:227 |
| `libPlain` | `019_biblioteca.js` | 1 | `167`:45 |
| `libSections` | `019_biblioteca.js` | 1 | `167`:44 |
| `lJuegos` | `216_jugar_mas_3.js` | 1 | `257`:67 |
| `lKottabos` | `216_jugar_mas_3.js` | 1 | `375`:36 |
| `loadState` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `195`:66 |
| `lPerro` | `216_jugar_mas_3.js` | 1 | `257`:176 |
| `m386Setup` | `061_sacar_partido_a_los_diez.js` | 1 | `900`:343 |
| `makeBeast` | `038_esferas_de_sueno.js` | 1 | `198`:25 |
| `makePersonGLB` | `009_personas.js` | 1 | `241`:14 |
| `mareShow` | `046_el_caballo.js` | 1 | `900`:344 |
| `mejVer` | `520_mejoras.js` | 1 | `521`:138 |
| `memfTick` | `320_memoria.js` | 1 | `458`:51 |
| `metHTML` | `276_metas.js` | 1 | `281`:67 |
| `metPromise` | `276_metas.js` | 1 | `510`:134 |
| `mglWork` | `382_fusion_lejana.js` | 1 | `393`:35 |
| `miBad` | `303_misiones_motor.js` | 1 | `493`:32 |
| `miBoard` | `303_misiones_motor.js` | 1 | `303`:121 |
| `miStart` | `303_misiones_motor.js` | 1 | `493`:30 |
| `mktSetup` | `058_dias_de_mercado.js` | 1 | `900`:345 |
| `moNext` | `226_momentos.js` | 1 | `500`:74 |
| `msgBtn` | `200_el_mensajero.js` | 1 | `225`:218 |
| `msgPush` | `200_el_mensajero.js` | 1 | `500`:41 |
| `mtGoal` | `092_ayuda_sin_llevar_de_la.js` | 1 | `530`:77 |
| `mtSetup` | `092_ayuda_sin_llevar_de_la.js` | 1 | `900`:346 |
| `natSpring` | `093_la_naturaleza_entre_las_ciudades.js` | 1 | `102`:84 |
| `nbD` | `364_niebla_ajustable.js` | 1 | `386`:16 |
| `nileX` | `059_egipto.js` | 1 | `285`:17 |
| `npcDress` | `186_caras_cuerpos_y_estatuas.js` | 1 | `279`:54 |
| `o10Blocked` | `259_optimizacion.js` | 1 | `319`:48 |
| `o8Tick` | `259_optimizacion.js` | 1 | `279`:70 |
| `obFinish` | `157_llegada.js` | 1 | `276`:116 |
| `obSay` | `157_llegada.js` | 1 | `160`:18 |
| `obStart` | `157_llegada.js` | 1 | `227`:151 |
| `ofSetup` | `057_oficios.js` | 1 | `900`:348 |
| `openJournal` | `019_biblioteca.js` | 1 | `128`:74 |
| `oqAfter` | `293_oclusion.js` | 1 | `384`:23 |
| `origen` | `053_forastero_a.js` | 1 | `276`:28 |
| `ostDomus` | `460_ostia_80.js` | 1 | `503`:16 |
| `ostInsula` | `460_ostia_80.js` | 1 | `503`:15 |
| `ovidSetup` | `075_las_metamorfosis_de_ovidio_libros.js` | 1 | `900`:349 |
| `p8Reg` | `339_personas_8.js` | 1 | `345`:249 |
| `p9Acc` | `345_personajes_9.js` | 1 | `346`:113 |
| `p9Life` | `345_personajes_9.js` | 1 | `346`:118 |
| `p9Post` | `345_personajes_9.js` | 1 | `346`:102 |
| `p9Reg` | `345_personajes_9.js` | 1 | `346`:100 |
| `p9Social` | `345_personajes_9.js` | 1 | `346`:178 |
| `pad` | `011_construccion_del_mundo.js` | 1 | `188`:35 |
| `pclCalm` | `394_precalentar.js` | 1 | `426`:23 |
| `pczD` | `365_menos_trabajo_lejano.js` | 1 | `386`:17 |
| `personMat` | `009_personas.js` | 1 | `183`:18 |
| `phCaption` | `086_el_anfiteatro_flavio_por_dentro.js` | 1 | `151`:84 |
| `phPreview` | `086_el_anfiteatro_flavio_por_dentro.js` | 1 | `434`:53 |
| `pieceAt` | `031_roma.js` | 1 | `272`:54 |
| `pjAvatar` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `101`:51 |
| `placeNewNPCs` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:399 |
| `placeReliefs` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `900`:400 |
| `placeWalkers` | `011_construccion_del_mundo.js` | 1 | `900`:401 |
| `popSetup` | `100_paredes_solidas_en_todos_los.js` | 1 | `900`:350 |
| `poseDream` | `037_la_escuela_de_atenas_de.js` | 1 | `900`:402 |
| `pplK` | `294_vuelo_ligero.js` | 1 | `309`:64 |
| `premAll` | `252_premios_leyendas.js` | 1 | `545`:388 |
| `prjList` | `262_parejas_de_repaso.js` | 1 | `266`:111 |
| `prjTalk` | `262_parejas_de_repaso.js` | 1 | `271`:103 |
| `procOff` | `194_procesiones.js` | 1 | `542`:45 |
| `progSetup` | `076_progresion.js` | 1 | `900`:351 |
| `pscCalm` | `420_compilar_en_paralelo.js` | 1 | `426`:24 |
| `pscOne` | `420_compilar_en_paralelo.js` | 1 | `458`:43 |
| `qcBuild` | `082_canteras_y_pigmentos.js` | 1 | `349`:75 |
| `qsbOne` | `387_grupos_quietos.js` | 1 | `419`:13 |
| `rawH` | `001_terreno.js` | 1 | `273`:39 |
| `rcSetup` | `098_el_campo.js` | 1 | `900`:353 |
| `rdSetup` | `095_los_caminos_mas_vivos.js` | 1 | `900`:354 |
| `recarveIsland` | `052_las_nueve_musas_mnemosine_y.js` | 1 | `185`:55 |
| `rfFloor` | `091_para_que_sirven_los_objetos.js` | 1 | `173`:14 |
| `rfSetup` | `091_para_que_sirven_los_objetos.js` | 1 | `146`:62 |
| `rmDests` | `348_prueba_de_mecanicas.js` | 1 | `350`:45 |
| `rmRun` | `348_prueba_de_mecanicas.js` | 1 | `355`:19 |
| `rndStations` | `219_prueba_de_rendimiento.js` | 1 | `350`:42 |
| `rndSys` | `219_prueba_de_rendimiento.js` | 1 | `355`:14 |
| `roadDist` | `005_modelos_de_blender.js` | 1 | `514`:48 |
| `romaColosseum` | `029_roma.js` | 1 | `086`:7 |
| `romaTheatres` | `032_glosario_lateral.js` | 1 | `900`:355 |
| `rvHouse` | `483_ravenna_80.js` | 1 | `503`:17 |
| `save` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `348`:9 |
| `seal2Cands` | `100_paredes_solidas_en_todos_los.js` | 1 | `259`:52 |
| `sealFootprints` | `002_colisiones.js` | 1 | `900`:356 |
| `sfxOficio` | `057_oficios.js` | 1 | `128`:79 |
| `sfxStep` | `004_sonido_sintesis_sin_archivos.js` | 1 | `338`:64 |
| `showArticle` | `019_biblioteca.js` | 1 | `167`:46 |
| `showZone` | `014_hud.js` | 1 | `500`:81 |
| `spAct` | `088_los_espiritus.js` | 1 | `150`:20 |
| `spSetup` | `088_los_espiritus.js` | 1 | `900`:357 |
| `stadiumG` | `013_destinos_nuevos_grecia_italia_hispania.js` | 1 | `324`:70 |
| `startQuiz` | `015_dialogo.js` | 1 | `087`:74 |
| `startStory` | `044_modo_historia.js` | 1 | `111`:137 |
| `stKind` | `186_caras_cuerpos_y_estatuas.js` | 1 | `218`:8 |
| `storyFinale` | `044_modo_historia.js` | 1 | `111`:133 |
| `storyNext` | `044_modo_historia.js` | 1 | `128`:73 |
| `sw2EncTalk` | `106_vida_en_el_mar_sw2.js` | 1 | `539`:50 |
| `swAct` | `105_mar_abierto.js` | 1 | `106`:86 |
| `swEnterSeg` | `105_mar_abierto.js` | 1 | `106`:75 |
| `swLeaveBoat` | `105_mar_abierto.js` | 1 | `106`:85 |
| `swOwnerTalk` | `105_mar_abierto.js` | 1 | `111`:103 |
| `termoPlus` | `069_delfos_y_las_termopilas_ampliados.js` | 1 | `900`:358 |
| `terrainH0` | `001_terreno.js` | 1 | `001`:116 |
| `thfTick` | `174_movimiento_dinamico.js` | 1 | `179`:68 |
| `toggleWings` | `047_dedalo_encerrado_en_su_propio.js` | 1 | `240`:65 |
| `tpDecorate` | `113_templos_por_dentro.js` | 1 | `173`:36 |
| `tpStatue` | `113_templos_por_dentro.js` | 1 | `197`:5 |
| `ttSetup` | `094_petteia_y_ludus_latrunculorum.js` | 1 | `900`:359 |
| `twStart` | `064_game_feel_2.js` | 1 | `078`:345 |
| `twTick` | `064_game_feel_2.js` | 1 | `335`:79 |
| `urbScaffold` | `074_urbanismo.js` | 1 | `173`:35 |
| `urbSetup` | `074_urbanismo.js` | 1 | `900`:360 |
| `usoGesto` | `524_objetos_que_se_usan.js` | 1 | `526`:123 |
| `usoLibre` | `524_objetos_que_se_usan.js` | 1 | `525`:194 |
| `usoPiedras` | `524_objetos_que_se_usan.js` | 1 | `525`:155 |
| `usoPon` | `524_objetos_que_se_usan.js` | 1 | `526`:166 |
| `usoSolo` | `524_objetos_que_se_usan.js` | 1 | `526`:75 |
| `uvKind` | `500_una_sola_voz.js` | 1 | `530`:79 |
| `uxThiefTick` | `091_para_que_sirven_los_objetos.js` | 1 | `174`:50 |
| `v2Event` | `114_vida_2.js` | 1 | `529`:104 |
| `vcBuild` | `267_vida_en_las_ciudades.js` | 1 | `268`:51 |
| `vcEvents` | `267_vida_en_las_ciudades.js` | 1 | `268`:54 |
| `vcHerald` | `267_vida_en_las_ciudades.js` | 1 | `271`:60 |
| `vcP` | `267_vida_en_las_ciudades.js` | 1 | `268`:40 |
| `vcPedagogo` | `267_vida_en_las_ciudades.js` | 1 | `268`:53 |
| `visSetup` | `089_mejoras_visuales_2.js` | 1 | `900`:361 |
| `visSwitch` | `384_visibilidad_recordada.js` | 1 | `391`:30 |
| `vjdEvent` | `498_viajes_con_decisiones.js` | 1 | `501`:177 |
| `vmFrum` | `081_vida_y_muerte.js` | 1 | `083`:80 |
| `vmS` | `081_vida_y_muerte.js` | 1 | `538`:182 |
| `vmSetup` | `081_vida_y_muerte.js` | 1 | `900`:362 |
| `vocSetup` | `078_vocabulario.js` | 1 | `900`:363 |
| `vsbAsk` | `437_pompeya_en_italia.js` | 1 | `539`:49 |
| `vuAct` | `056_vida_urbana.js` | 1 | `366`:14 |
| `vueloBird` | `227_vuelo_de_entrada.js` | 1 | `232`:18 |
| `vueloOK` | `227_vuelo_de_entrada.js` | 1 | `219`:230 |
| `vuSetup` | `056_vida_urbana.js` | 1 | `900`:364 |
| `w10Buy` | `448_obras_y_oficios.js` | 1 | `454`:165 |
| `w2Stall` | `214_graficos_2.js` | 1 | `243`:23 |
| `warSetup` | `093_la_naturaleza_entre_las_ciudades.js` | 1 | `900`:365 |
| `wildBuild` | `093_la_naturaleza_entre_las_ciudades.js` | 1 | `093`:232 |
| `windMat` | `064_game_feel_2.js` | 1 | `155`:14 |
| `windTick` | `064_game_feel_2.js` | 1 | `214`:58 |
| `wingsTick` | `047_dedalo_encerrado_en_su_propio.js` | 1 | `247`:41 |
| `wxBolt` | `090_el_tiempo.js` | 1 | `129`:36 |
| `wxPick` | `090_el_tiempo.js` | 1 | `098`:80 |
| `x3Furnish` | `217_graficos_3.js` | 1 | `243`:30 |
| `x3Gulls` | `217_graficos_3.js` | 1 | `242`:35 |
| `x3PigTick` | `217_graficos_3.js` | 1 | `242`:30 |
| `x4Missions` | `229_jugabilidad_4.js` | 1 | `276`:108 |
| `x4Panel` | `229_jugabilidad_4.js` | 1 | `278`:38 |
| `zfTick` | `353_zonas_fundidas.js` | 1 | `363`:18 |
