# Citas cotejadas con los textos de Perseus

Generado por `herramientas/citas_en_linea.py`. Para cada cita del juego (fuera de comentarios del código) se toman los nombres propios
de la frase que la precede y se buscan en el pasaje citado de Perseus Digital Library (traducción inglesa y original griego o latino,
con la numeración de referencia; nombres comparados sin acentos y con la transliteración y las equivalencias habituales:
Zeus/Júpiter, Atenea/Minerva…). Es una criba automática: «no casa» no prueba un error, pero obliga a revisarla a mano.

## Revisión a mano (16/12/2026)

Se leyeron una a una las 163 que «no casan» y las 45 que «casan cerca». Casi todas son fallos de la criba, no del juego:
el texto de Perseus solo está en griego o latín y el nombre no se reconoce (Lequeo/Λέχαιον, Escilunte/Σκιλλοῦς), el nombre de la
frase no está en el pasaje aunque el hecho sí (Pericles en su propio discurso), la cita remite a un autor distinto del que la criba
supone (Pseudo-Jenofonte frente a Aristóteles) o el «nombre» es una palabra del rótulo («Leyenda ·»). Errores reales encontrados y
corregidos: la sacerdotisa del Hereo de Argos que provocó el incendio del 423 se llama Crisis (Χρυσίς, Tucídides IV 133), no Criseida.
Plinio se coteja con el latín de Mayhoff (capítulo y parágrafo) y el inglés de Bostock (su propio capítulo): vale cualquiera de las tres
numeraciones. Dion Casio, con el griego de Perseus (libros XXXVI-LV) y la traducción completa de H. B. Foster (1905, Project Gutenberg).
Las 179 citas de los dos se revisaron además a mano, una a una, también las «sin nombres». Error encontrado y corregido: los jinetes
del Gránico de Lisipo que Metelo llevó a Roma están en Plinio XXXIV 64, no en XXXVI 43 (113, templo de Júpiter Estátor).

| Resultado | Citas |
|---|---|
| sin nombres | 1585 |
| casa | 575 |
| no casa | 174 |
| casa cerca | 45 |
| sin texto | 35 |

## Por obra

| Obra | Cotejadas | Casan en el pasaje exacto | Sin texto en Perseus |
|---|---|---|---|
| Homero, Odisea | 124 | 36 | 0 |
| Tucídides | 134 | 29 | 0 |
| Aristóteles, Constitución de los atenienses | 68 | 7 | 0 |
| Homero, Ilíada | 80 | 24 | 0 |
| Hesíodo, Teogonía | 69 | 24 | 0 |
| Jenofonte, Helénicas | 65 | 25 | 0 |
| Diodoro Sículo | 94 | 23 | 0 |
| Heródoto | 236 | 51 | 0 |
| Pausanias | 301 | 71 | 22 |
| Jenofonte, Anábasis | 15 | 3 | 0 |
| Estrabón | 248 | 60 | 0 |
| Ovidio, Metamorfosis | 89 | 32 | 0 |
| Apolodoro, Biblioteca | 118 | 36 | 5 |
| Arriano, Anábasis | 6 | 1 | 1 |
| Tito Livio | 92 | 20 | 1 |
| Vitruvio | 22 | 3 | 0 |
| Ovidio, Fastos | 55 | 12 | 0 |
| Dionisio de Halicarnaso | 23 | 1 | 0 |
| Tácito, Anales | 53 | 13 | 0 |
| Suetonio, Domiciano | 4 | 0 | 0 |
| Hesíodo, Trabajos y días | 30 | 5 | 0 |
| Aristóteles, Política | 12 | 0 | 0 |
| Virgilio, Eneida | 81 | 32 | 0 |
| Plinio el Viejo, Historia natural | 125 | 29 | 4 |
| Dion Casio | 48 | 4 | 0 |
| Marcial | 41 | 3 | 0 |
| Suetonio, Tito | 27 | 2 | 2 |
| Suetonio, Vespasiano | 8 | 1 | 0 |
| Suetonio, Claudio | 21 | 3 | 0 |
| Juvenal | 21 | 3 | 0 |
| Suetonio, Nerón | 11 | 4 | 0 |
| Suetonio, Julio César | 15 | 3 | 0 |
| Suetonio, Augusto | 52 | 12 | 0 |
| Tácito, Historias | 11 | 2 | 0 |
| Apuleyo, Metamorfosis | 4 | 0 | 0 |
| Suetonio, Calígula | 4 | 0 | 0 |
| Platón, Leyes | 1 | 0 | 0 |
| Suetonio, Tiberio | 4 | 1 | 0 |
| Suetonio, Vitelio | 1 | 0 | 0 |
| Suetonio, Galba | 1 | 0 | 0 |

## No casan (revisar)

- `010_contenido.js:621` **Helénicas IV 5.11-18** — nombres: Lequeo — «la mora espartana destruida en el Lequeo, 390»
- `010_contenido.js:625` **Tucídides II 99-100** — nombres: Arquelao — «Arquelao»
- `010_contenido.js:631` **Odisea XXIV 71-84** — nombres: Aquiles — «tumba de Aquiles»
- `010_contenido.js:641` **Heródoto I 61-64** — nombres: Lígdamis — «el tirano Lígdamis»
- `010_contenido.js:644` **Constitución de los atenienses 21** — nombres: Clístenes — «reformas de Clístenes»
- `010_contenido.js:652` **Pausanias I 3.1** — nombres: Cerámico — «el barrio del Cerámico»
- `010_contenido.js:653` **Tucídides II 45.2** — nombres: Pericles — «Pericles sobre la fama de las mujeres»
- `010_contenido.js:657` **Tucídides II 45.2** — nombres: Pericles — «Pericles sobre las mujeres»
- `010_contenido.js:658` **Jenofonte, Anábasis V 3.7-13** — nombres: Escilunte — «su finca en Escilunte»
- `010_contenido.js:663` **Heródoto VI 27** — nombres: Quíos — «una escuela de Quíos cuyo techo se hunde, 494»
- `010_contenido.js:667` **Arriano, Anábasis I 12.1** — nombres: Alejandro — «Alejandro en la tumba»
- `010_contenido.js:677` **Tucídides II 18** — nombres: Beocia — «Énoe, fortaleza en el camino de Beocia»
- `010_contenido.js:707` **Tucídides VI 54.6** — nombres: Pisístrato — «dedicado por Pisístrato, nieto del tirano»
- `022_roma_ano_80_d_c.js:295` **Dionisio de Halicarnaso, Antigüedades romanas III 68** — nombres: Circo — «el Circo»
- `022_roma_ano_80_d_c.js:304` **Metamorfosis XV 622-744** — nombres: Esculapio — «la llegada de Esculapio a la isla»
- `025_roma.js:24` **Dion Casio LIII 27** — nombres: Adriano — «dice que su techo «abovedado» recordaba el cielo. El juego muestra una rotonda con cúpula: es una hipótesis, y la cúpula de hormigón de 43 m es, con seguridad, de Adriano.\n(»
- `025_roma.js:24` **Plinio, Historia natural XXXVI 38** — nombres: Adriano — «aba al norte, y Dion Casio dice que su techo «abovedado» recordaba el cielo. El juego muestra una rotonda con cúpula: es una hipótesis, y la cúpula de hormigón de 43 m es, con seguridad, de Adriano.\n(Dion Casio LIII 27;»
- `032_glosario_lateral.js:326` **Eneida X 284** — nombres: Aparece — «Se dice para animar a alguien ante una empresa difícil. Aparece en Virgilio (»
- `035_esparta_386_a_c_y.js:372` **Diodoro XI 65** — nombres: Argos — «la destrucción por Argos, 468»
- `040_caballo.js:335` **Tucídides II 100** — nombres: Arquelao — «las obras de Arquelao»
- `040_caballo.js:345` **Heródoto VI 76-83** — nombres: Sepea — «Sepea»
- `050_calendario_de_fiestas.js:13` **Constitución de los atenienses 60** — nombres: Friso — «Friso del Partenón; Aristóteles,»
- `050_calendario_de_fiestas.js:230` **Heródoto IV 79** — nombres: Glaucotea — «364e-365a; Demóstenes 18.259-260 (las iniciaciones privadas que dirigía Glaucotea);»
- `050_calendario_de_fiestas.js:280` **Fastos IV 821-824** — nombres: Festo — «Varrón en Macrobio, Saturnales I 16.17-18; Festo s.v. mundus; Plutarco, Rómulo 11; Ovidio,»
- `052_las_nueve_musas_mnemosine_y.js:922` **Heródoto I 93-94** — nombres: Lidia — «Lidia»
- `052_las_nueve_musas_mnemosine_y.js:922` **Helénicas V 1.30-31** — nombres: Sardes — «la lectura de la paz en Sardes»
- `052_las_nueve_musas_mnemosine_y.js:999` **Suetonio, César 7** — nombres: Alejandro — «César ante la estatua de Alejandro»
- `052_las_nueve_musas_mnemosine_y.js:1425` **Juvenal, Sátiras III 232-238** — nombres: Julia — «Ley Julia municipal (45 a.C.);»
- `055_los_fastos.js:40` **Plinio, Historia natural VII 213-215** — nombres: Catania — «el reloj de Catania»
- `059_egipto.js:134` **Estrabón XVII 1.6-10** — nombres: Alejandría — «Alejandría»
- `059_egipto.js:135` **Plinio, Historia natural XXXVI 75-77** — nombres: Esfinge — «pirámides y Esfinge»
- `061_sacar_partido_a_los_diez.js:270` **Constitución de los atenienses 60** — nombres: Lisias — «>Lisias VII; Aristóteles,»
- `065_equivalentes_romanos_ano_80.js:6` **Suetonio, Claudio 18-19** — nombres: Flavio, Josefo — «>Flavio Josefo, La guerra de los judíos II 383-386;»
- `072_misiones_finales_de_las_cualidades.js:82` **Plinio, Historia natural XXXIII 83** — nombres: Ningún — «De oro macizo, y la pagué yo. Ningún hombre se había atrevido antes (»
- `072_misiones_finales_de_las_cualidades.js:187` **Eneida VI 43-44** — nombres: Entras — «<p>Entras en la galería. De sus cien bocas salen cien voces (»
- `072_misiones_finales_de_las_cualidades.js:270` **Dion Casio LXVI 25** — nombres: Durante — «<p>Las fieras salen por trampillas desde los sótanos. Durante los juegos se mataron unos nueve mil animales, y hubo grullas que luchaban entre sí, elefantes y cazadoras mujeres (»
- `072_misiones_finales_de_las_cualidades.js:270` **Suetonio, Tito 7** — nombres: Durante — «<p>Las fieras salen por trampillas desde los sótanos. Durante los juegos se mataron unos nueve mil animales, y hubo grullas que luchaban entre sí, elefantes y cazadoras mujeres (Dion Casio LXVI 25;»
- `073_artistas_del_386_a_c.js:116` **Marcial XI 48** — nombres: Campania, Aníbal, Púnica, Nápoles, Cartas — «rme sobre la guerra contra Aníbal, la Púnica. Es dueño de la tumba de Virgilio, junto a Nápoles, y la visita como un templo. Cada año celebra el cumpleaños del poeta con más devoción que el suyo (Plinio, Cartas III 7, 8;»
- `073_artistas_del_386_a_c.js:120` **Eneida II 40-56** — nombres: Temo — «luso cuando traen regalos», y le clavó una lanza. Entonces salieron del mar dos serpientes enormes que lo mataron con sus hijos. Los troyanos creyeron que era un castigo de los dioses y metieron el caballo en la ciudad (»
- `088_los_espiritus.js:20` **Tucídides II 15** — nombres: Focio, Suda — «>Fuentes: los léxicos de Focio y la Suda («Θύραζε Κῆρες»); sobre la fiesta,»
- `093_la_naturaleza_entre_las_ciudades.js:184` **Leyes XI 918-919** — nombres: Tienen, Heracles — «e unos óbolos. Tienen mala fama. En Las ranas de Aristófanes, dos posaderas se lanzan contra Heracles porque la última vez se comió dieciséis panes y no pagó (549-578), y Platón propone vigilar de cerca a los posaderos (»
- `093_la_naturaleza_entre_las_ciudades.js:415` **Helénicas IV 5, 11-17** — nombres: Lequeo — «el Lequeo, 390 a.C.»
- `093_la_naturaleza_entre_las_ciudades.js:428` **Estrabón IV 5, 2** — nombres: Britania — «exportaciones de Britania»
- `094_petteia_y_ludus_latrunculorum.js:12` **Heródoto VI 111-117** — nombres: Milcíades — «Milcíades alargó la línea ateniense para igualar el frente persa: el centro quedó débil, con pocas filas, y las alas fuertes. El centro cedió, pero las alas vencieron y se cerraron sobre los persas por los dos lados (»
- `094_petteia_y_ludus_latrunculorum.js:71` **Tucídides IV 26-40** — nombres: Esfacteria — «Unos cuatrocientos espartanos quedaron atrapados en la isla de Esfacteria. Las tropas ligeras atenienses, muchas más, los acosaron con flechas y piedras sin dejarse alcanzar (»
- `094_petteia_y_ludus_latrunculorum.js:71` **Tácito, Historias II 39-45** — nombres: Postumia — «El año de los cuatro emperadores. Los ejércitos de Otón y de Vitelio, romanos contra romanos, se enfrentaron junto a la Vía Postumia, entre viñas y zanjas (»
- `095_los_caminos_mas_vivos.js:53` **Tucídides IV 67** — nombres: Ática — «>Los peripoloi, «los que dan la vuelta», vigilaban los fortines y caminos del Ática (»
- `097_el_zurron_y_los_objetos.js:77` **Suetonio, Augusto 50** — nombres: Alejandro — « hierro u oro. Se aprieta sobre la cera para cerrar cartas, testamentos y contratos: el sello vale como tu firma. Augusto selló primero con una esfinge, luego con la cabeza de Alejandro y al final con su propio retrato (»
- `100_paredes_solidas_en_todos_los.js:127` **Juvenal, Sátiras III 62** — nombres: Gestae, Esclavos — «s adultos recibían trigo gratis (Augusto, Res Gestae 15). Los catálogos regionarios (siglo IV) cuentan unas 46.000 ínsulas y 1.790 domus. Esclavos, quizá un cuarto o un tercio de la población; muchos extranjeros libres (»
- `101_vestuario.js:27` **Suetonio, Claudio 15** — nombres: Solo — «Solo pueden vestirla los ciudadanos romanos. Claudio se la hizo quitar a extranjeros que se hacían pasar por ciudadanos (»
- `101_vestuario.js:62` **Constitución de los atenienses 1** — nombres: Atenas, Pseudo — «no hay leyes sobre la ropa: un meteco o un forastero puede vestir lo mismo que un ciudadano. «Aquí no distinguirías por la ropa a un ciudadano de un meteco o de un esclavo», se queja un autor ateniense (Pseudo-Jenofonte,»
- `102_ambientacion.js:15` **Constitución de los atenienses 51** — nombres: Pesas — «Pesas de bronce y de plomo con el sello de la ciudad. Los metronómoi vigilan que nadie engañe en el peso; los agoranómoi, que la mercancía sea buena (Aristóteles,»
- `105_mar_abierto.js:246` **Suetonio, Tiberio 11** — nombres: Rodas, Bruto — «XXXIV 41). Rodas tiene además una famosa escuela de retórica: allí estudió Cicerón (Bruto 316), y allí se retiró Tiberio varios años (»
- `105_mar_abierto.js:250` **Plinio, Historia natural IX 124-141** — nombres: Tiro, Sidón — «Tiro y Sidón, las viejas ciudades fenicias, son famosas por la púrpura, el tinte más caro del mundo: se saca de un caracol de mar, el múrice, y hacen falta miles para teñir un manto; el olor de los talleres es terrible (»
- `105_mar_abierto.js:262` **Metamorfosis XV 60-478** — nombres: Pitágoras — «</i>: Pitágoras explica que todo cambia y nada muere, y que por eso no hay que comer animales (»
- `105_mar_abierto.js:273` **Estrabón V 2.6** — nombres: Ilva, Elba, Populonia — «<p>Ilva, la Elba de hoy, tiene minas de hierro que ya explotaban los etruscos; el mineral se fundía en Populonia, enfrente, en la costa (»
- `106_vida_en_el_mar_sw2.js:29` **Ilíada I 357-363** — nombres: Aquiles — «</i>, cuando Aquiles llora junto al mar, ella sube de las profundidades «como la niebla», se sienta a su lado y lo acaricia (»
- `108_roma.js:66` **Diodoro XVI 83** — nombres: Hierón — «el altar de Hierón»
- `108_roma.js:68` **Pausanias X 17** — nombres: Cerdeña — «Cerdeña y la hierba sardonia»
- `109_roma.js:251` **Diodoro XIII 82** — nombres: Olimpieion — «el Olimpieion»
- `111_roma.js:25` **Dion Casio LXVI 21-23** — nombres: Joven, Cartas — «>Fuentes: Plinio el Joven, Cartas VI 16 y VI 20 (escritas hacia el 106);»
- `116_veinte_destinos_mas_modo_atenas.js:110` **Heródoto (IV 195** — nombres: Zacinto — «En Zacinto había manantiales de betún natural de los que se extraía pez para calafatear barcos.»
- `141_creta_centro.js:14` **Historia natural XII 11** — nombres: Teofrasto — «Teofrasto (Historia de las plantas I 9, 5) y Plinio (»
- `141_creta_centro.js:16` **Jenofonte, Anábasis I 2, 9** — nombres: Diez — «Los arqueros cretenses eran los más famosos del mundo griego y se contrataban como mercenarios: en la expedición de los Diez Mil (401 a.C.) iban doscientos (»
- `141_creta_centro.js:16` **Jenofonte, Anábasis I 2, 9** — nombres: Diez — «Los arqueros cretenses eran los más famosos del mundo griego y se contrataban como mercenarios: en la expedición de los Diez Mil (401 a.C.) iban doscientos (»
- `190_entonces_y_ahora.js:8` **Pausanias I 24** — nombres: Fidias, Antigüedad — «La estatua de oro y marfil de Fidias se perdió en la Antigüedad tardía. La conocemos por descripciones (»
- `204_puertas_a_interiores.js:157` **Pausanias I 28,6** — nombres: Euménides — «>Esquilo, <i>Euménides</i> 107;»
- `205_hermes_y_el_caduceo.js:33` **Heródoto VII 133–136** — nombres: Darío — «los heraldos de Darío»
- `205_hermes_y_el_caduceo.js:33` **Tucídides I 146** — nombres: Darío — «>Los heraldos (kérykes) eran inviolables; el caduceo era su insignia. Ver Heródoto VII 133–136 (los heraldos de Darío) y»
- `208_portal_de_las_leyendas.js:150` **Apolodoro, Biblioteca II 5,2** — nombres: Leyenda — «Leyenda ·»
- `210_mas_leyendas.js:113` **Apolodoro, Biblioteca II 5,6** — nombres: Leyenda — «Leyenda ·»
- `210_mas_leyendas.js:144` **Apolodoro, Biblioteca II 5,1** — nombres: Leyenda — «Leyenda ·»
- `211_jugar_mas.js:109` **Dion Casio LXVI 25** — nombres: Inaugurado — «Inaugurado por Tito en el 80 con cien días de juegos (Suetonio, Tito 7;»
- `211_jugar_mas.js:109` **Suetonio, Tito 7** — nombres: Inaugurado — «Inaugurado por Tito en el 80 con cien días de juegos (»
- `216_jugar_mas_3.js:35` **Heródoto VI 84** — nombres: Beber — «Beber vino puro era cosa de escitas, decían los griegos (»
- `237_diomedes.js:35` **Ilíada (VI 212-236** — nombres: Clava — «<p>Clava la lanza en la tierra, os dais la mano y cambiáis las armas: él te da su armadura de bronce. Así lo cuenta la»
- `237_diomedes.js:88` **Eneida XI 225-295** — nombres: Leyenda — «Leyenda · Virgilio,»
- `237_diomedes.js:100` **Ilíada V 330-340** — nombres: Venus — ««A Venus, en la mano (XI 276-277;»
- `250_trabajos_de_heracles.js:45` **Diodoro IV 12** — nombres: Euristeo, Erimanto, Heracles, Micenas — «to vivo. Heracles lo hizo salir de su guarida a gritos, lo obligó a correr por la nieve honda hasta que se cansó y lo llevó a Micenas a hombros; Euristeo, del miedo, se escondió en una tinaja de bronce (Apolodoro II 5,4;»
- `250_trabajos_de_heracles.js:46` **Apolodoro, Biblioteca II 5,4** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:51` **Apolodoro, Biblioteca II 5,7** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:56` **Apolodoro, Biblioteca II 5,12** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:63` **Apolodoro, Biblioteca II 5,8** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:82` **Apolodoro, Biblioteca II 5,3** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:101` **Apolodoro, Biblioteca II 5,10** — nombres: Leyenda — «Leyenda ·»
- `250_trabajos_de_heracles.js:129` **Hesíodo, Teogonía 333-335** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:100` **Hesíodo, Teogonía 274-283** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:115` **Ilíada VI 179-183** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:154` **Ilíada XX 145-148** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:158` **Apolodoro II 4,3** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:163` **Apolodoro II 4,7** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:168` **Ilíada IX 529-599** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:172` **Metamorfosis III 31-98** — nombres: Leyenda — «Leyenda · Ovidio,»
- `251_bestiario_leyendas.js:176` **Apolodoro II 1,3** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:194` **Odisea XII 85-100** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:198` **Odisea XII 101-110** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:206` **Odisea XII 39-54** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:233` **Eneida II 199-227** — nombres: Leyenda — «Leyenda · Virgilio,»
- `251_bestiario_leyendas.js:252` **Hesíodo, Teogonía 820-868** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:266` **Hesíodo, Teogonía 147-153** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:271` **Hesíodo, Teogonía 295-305** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:274` **Heródoto (IV 8-10** — nombres: Equidna, Tifón, Ortro, Cerbero, Hidra, Quimera — «(Teogonía 295-305), Equidna es una ninfa de ojos vivos y bellas mejillas por arriba y una serpiente enorme por abajo, que vive en una cueva; con Tifón fue madre de Ortro, Cerbero, la Hidra y la Quimera.»
- `251_bestiario_leyendas.js:276` **Metamorfosis XII 210-535** — nombres: Leyenda — «Leyenda · Ovidio,»
- `251_bestiario_leyendas.js:279` **Ilíada I 262-268** — nombres: Pirítoo, Tesalia — «En el mito, los centauros, invitados a la boda de Pirítoo, rey de los lápitas de Tesalia, se emborracharon e intentaron raptar a la novia y a las mujeres; lápitas y centauros lucharon (»
- `251_bestiario_leyendas.js:281` **Heródoto III 116** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:286` **Heródoto II 73** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:308` **Pausanias IX 20,4** — nombres: Leyenda — «Leyenda ·»
- `251_bestiario_leyendas.js:329` **Hesíodo, Teogonía 139-146** — nombres: Leyenda — «Leyenda ·»
- `255_inframundo.js:48` **Odisea XXIV 1-14** — nombres: Psicopompo — ««Soy el mensajero de los dioses y el único que va y viene entre los vivos y los muertos. Por eso me llaman Psicopompo, “el que lleva las almas”.» (»
- `255_inframundo.js:48` **Odisea XXIV 1-14** — nombres: Psicopompo — ««Soy el mensajero de los dioses y el único que va y viene entre los vivos y los muertos. Por eso me llaman Psicopompo, “el que lleva las almas”.» (»
- `255_inframundo.js:67` **Odisea XI 488-491** — nombres: Preferiría — ««No me consueles de la muerte. Preferiría ser jornalero en la tierra, al servicio de un hombre pobre, que reinar sobre todos los muertos.» (»
- `255_inframundo.js:68` **Odisea XI 539** — nombres: Ulises, Aquiles — «Los prados de asfódelos, una planta de flores pálidas: aquí van casi todas las sombras, ni castigadas ni premiadas. Ulises vio a Aquiles marcharse a grandes zancadas por ellos (»
- `257_jugabilidad_7.js:168` **Estrabón (VI 2,11** — nombres: Pequeño — «Pequeño y blanco, de compañía.»
- `260_jugabilidad_8.js:57` **Suetonio, Tito 7** — nombres: Anfiteatro, Flavio — «El que pagaba los juegos (editor) ganaba fama y votos. En el 80 d.C. el emperador Tito inaugura el Anfiteatro Flavio con cien días de juegos (»
- `260_jugabilidad_8.js:67` **Suetonio, Tito 7** — nombres: Anfiteatro, Flavio — «El Anfiteatro Flavio se inaugura en el 80 d.C., con Tito, y con cien días de juegos (»
- `266_mejoras_en_todos_los_mapas.js:71` **Suetonio, César 7** — nombres: Herakleion, Alejandro — «El Herakleion de Gades era famosísimo; César lloró allí ante una estatua de Alejandro (»
- `280_leyendas_2.js:103` **Apolodoro, Biblioteca II 5,5** — nombres: Leyenda — «Leyenda ·»
- `280_leyendas_2.js:108` **Apolodoro, Biblioteca II 5,9** — nombres: Leyenda — «Leyenda ·»
- `281_atencion_2000.js:87` **Odisea V 272** — nombres: Boyero — «El Boyero, «que se pone tarde» (»
- `282_alejandria.js:54` **Estrabón XVII 1.8** — nombres: Dinócrates, Alejandro — « columnas. El arquitecto Dinócrates de Rodas trazó la ciudad a cordel para Alejandro, como un manto macedonio extendido entre el mar y el lago, y orientó las calles para que la brisa del norte las refresque en verano.\n(»
- `282_alejandria.js:110` **Suetonio, Claudio 42** — nombres: Euclides, Eratóstenes, Tierra, Herófilo — «eometría, Eratóstenes midió la Tierra, Herófilo estudió por dentro el cuerpo humano y setenta y dos sabios tradujeron al griego la Ley de los judíos. El emperador Claudio le añadió un edificio nuevo.\n(Estrabón XVII 1.8;»
- `282_alejandria.js:116` **Dion Casio LI 16** — nombres: Ptolomeos, Nadie — «. Cuando le ofrecieron ver también a los Ptolomeos, respondió que había venido a ver a un rey, no a muertos. Nadie sabe hoy dónde estaba: la forma del edificio es una hipótesis.\n(Estrabón XVII 1.8; Suetonio, Augusto 18;»
- `282_alejandria.js:116` **Estrabón XVII 1.8** — nombres: Ptolomeos, Nadie — « dice que le rompió un trozo de la nariz. Cuando le ofrecieron ver también a los Ptolomeos, respondió que había venido a ver a un rey, no a muertos. Nadie sabe hoy dónde estaba: la forma del edificio es una hipótesis.\n(»
- `282_alejandria.js:116` **Suetonio, Augusto 18** — nombres: Ptolomeos, Nadie — «ó un trozo de la nariz. Cuando le ofrecieron ver también a los Ptolomeos, respondió que había venido a ver a un rey, no a muertos. Nadie sabe hoy dónde estaba: la forma del edificio es una hipótesis.\n(Estrabón XVII 1.8;»
- `282_alejandria.js:121` **Estrabón XVII 1.10** — nombres: Alejandría — «n estadio. Aquí se entrenan los jóvenes de las familias griegas, y estar inscrito en el gimnasio es lo que distingue a un ciudadano de Alejandría de un simple egipcio. Al lado están los tribunales y unos bosquecillos.\n(»
- `282_alejandria.js:151` **Estrabón XVII 1.10** — nombres: Muchas — «s: jardines, tumbas de todas clases y talleres donde se embalsama a los difuntos. Muchas tumbas son galerías excavadas en la roca, con nichos para muchos muertos y pinturas que mezclan dioses egipcios y ropas griegas.\n(»
- `282_alejandria.js:154` **Estrabón XVII 1.10** — nombres: Fuera, Puerta, Canópica — «Fuera de la Puerta Canópica, la pista de las carreras de carros. Los alejandrinos se apasionan tanto por los caballos que Dión de Prusa les dirá que en el hipódromo pierden la cabeza como borrachos.\n(»
- `285_tebas_egipto.js:178` **Estrabón XVII 1.46** — nombres: Germánico — «lo oyó y sospechó un truco; Germánico vino a oírlo en el año 19. En sus piernas hay grabados nombres y poemas de visitantes.\n(»
- `285_tebas_egipto.js:191` **Diodoro I 47-49** — nombres: Alrededor, Shelley — «Alrededor, filas de almacenes de adobe con bóveda, para el grano y los tesoros del templo. Sus restos inspirarán en 1818 un poema famoso de Shelley.\n(»
- `285_tebas_egipto.js:225` **Diodoro I 46.7** — nombres: Detrás, Casi — «, excavadas en la roca y decoradas con los textos del viaje del sol por la noche. Casi todas las saquearon los ladrones hace siglos. En el juego las entradas están en esta ladera; las de verdad, en el valle de detrás.\n(»
- `287_giza.js:62` **Heródoto II 124-125** — nombres: Gran, Pirámide, Quizá — « seis codos por lado. Quizá nunca se colocó la última piedra; quizá se cayó. Las caras, en cambio, todavía están cubiertas de caliza blanca y pulida, tan bien encajada que de lejos parece una sola piedra.\n(Diodoro I 63;»
- `287_giza.js:62` **Diodoro I 63** — nombres: Quizá — «plataforma de seis codos por lado. Quizá nunca se colocó la última piedra; quizá se cayó. Las caras, en cambio, todavía están cubiertas de caliza blanca y pulida, tan bien encajada que de lejos parece una sola piedra.\n(»
- `288_buceo.js:142` **Tucídides IV 26** — nombres: Esfacteria — «if(!ro&&D.segs.jonico){   // Esfacteria: llevar odres a nado sin que te vean los barcos atenienses (»
- `289_buceo_2.js:153` **Hesíodo, Teogonía 930** — nombres: Higino, Astronomía — «>Higino, Astronomía II 17;»
- `290_talos_hefesto.js:123` **Ilíada XVIII 373-377** — nombres: Veinte — «Veinte trípodes con ruedas de oro que van solos a la asamblea de los dioses y vuelven solos a casa (»
- `290_talos_hefesto.js:123` **Ilíada XVIII 373-377** — nombres: Veinte — «Veinte trípodes con ruedas de oro que van solos a la asamblea de los dioses y vuelven solos a casa (»
- `295_inframundo_completo.js:114` **Odisea XXIV 12** — nombres: Sueños — «El pueblo de los Sueños: casas bajas, envueltas en bruma, de donde salen los sueños hacia los que duermen arriba (»
- `295_inframundo_completo.js:184` **Odisea IV 499-511** — nombres: Polignoto — «Polignoto lo pintó con la piel como la de un náufrago, con la sal todavía encima: murió en el mar (Pausanias X 31,1;»
- `296_vida_en_los_barrios.js:62` **Odisea (XX 105-119** — nombres: Moler — «En el 386 a.C. aún se muele a mano, en una piedra de vaivén; el molino de tolva llegó algo después y el giratorio mucho más tarde. Moler era el trabajo más pesado de la casa, y en la»
- `296_vida_en_los_barrios.js:104` **Suetonio, Nerón 16** — nombres: Lentejas, Algunos — «Lentejas, garbanzos, salchichas, pan y vino con agua caliente. Algunos emperadores intentaron limitarlo: Nerón prohibió vender en las tabernas nada cocinado salvo legumbres y verduras (»
- `296_vida_en_los_barrios.js:104` **Suetonio, Nerón 16** — nombres: Lentejas, Algunos — «Lentejas, garbanzos, salchichas, pan y vino con agua caliente. Algunos emperadores intentaron limitarlo: Nerón prohibió vender en las tabernas nada cocinado salvo legumbres y verduras (»
- `296_vida_en_los_barrios.js:109` **Marcial XIV 1** — nombres: Pintura, Salvio, Pompeya — «Pintura de la caupona de Salvio, Pompeya (CIL IV 3494);»
- `296_vida_en_los_barrios.js:169` **Heródoto II 37** — nombres: Egipto — «El lino es la tela de Egipto: los sacerdotes solo pueden vestir lino, y las momias se envuelven en vendas de lino (»
- `296_vida_en_los_barrios.js:178` **Heródoto (II 77** — nombres: Beben — ««Beben un vino hecho de cebada, porque en su tierra no hay viñas», dice»
- `298_usos_de_los_objetos.js:43` **Odisea XI 578-581** — nombres: Ticio — «La piedra pasa silbando y los dos buitres levantan el vuelo… y vuelven en cuanto se posa el polvo. El castigo de Ticio no se acaba nunca (»
- `302_dia_a_dia_libros.js:24` **Heródoto VI 84** — nombres: Casi, Beber — «Casi nunca: se mezcla con agua en una crátera, a menudo dos o tres partes de agua por una de vino, y se enfría en un psictér con nieve o agua fría. Beber vino puro era cosa de escitas, decían los griegos (»
- `302_dia_a_dia_libros.js:43` **Historia natural XXIX 61-62** — nombres: Brindisi, Foro — «de Apio, posaderos tacaños y barqueros que gritan; mosquitos y ranas que no le dejan dormir; en otra posada, la cocina casi se quema y el humo le hace llorar. Plinio habla de las chinches y de los remedios contra ellas (»
- `302_dia_a_dia_libros.js:44` **Plinio, Historia natural XXIX 61-62** — nombres: Esernia — «CIL IX 2689 (Esernia); Horacio, Sátiras I 5;»
- `304_misiones_atenas.js:13` **Constitución de los atenienses 52** — nombres: Once — «los Once»
- `304_misiones_atenas.js:22` **Tucídides (VI 60** — nombres: Andócides — «Es la versión de Andócides, que se salvó gracias a ella;»
- `304_misiones_atenas.js:50` **Constitución de los atenienses 10** — nombres: Formión, Isócrates, Trapezítico, Nicofonte — «Demóstenes XXXVI (Por Formión) y Isócrates XVII (Trapezítico, hacia el 393 a.C.); la ley de Nicofonte (SEG 26, 72, del 375/4 a.C.); Aristóteles,»
- `304_misiones_atenas.js:57` **Constitución de los atenienses 51** — nombres: Lisias — «Lisias XXII (hacia el 386 a.C.); Aristóteles,»
- `304_misiones_atenas.js:57` **Constitución de los atenienses 51** — nombres: Lisias — «Lisias XXII (hacia el 386 a.C.); Aristóteles,»
- `304_misiones_atenas.js:120` **Tucídides VI 56-58** — nombres: Partenón — «El friso del Partenón; IG II² 334 (reparto de la carne, hacia el 335 a.C.);»
- `304_misiones_atenas.js:120` **Constitución de los atenienses 60** — nombres: Partenón — «El friso del Partenón; IG II² 334 (reparto de la carne, hacia el 335 a.C.); Tucídides VI 56-58; Aristóteles,»
- `305_misiones_roma.js:31` **Plinio, Historia natural II 247** — nombres: Cleomedes — «Cleomedes, Sobre los movimientos circulares I 7 (posterior); Estrabón II 5, 7;»
- `305_misiones_roma.js:31` **Estrabón II 5, 7** — nombres: Cleomedes — «Cleomedes, Sobre los movimientos circulares I 7 (posterior);»
- `305_misiones_roma.js:101` **Suetonio, Tiberio 2** — nombres: Drépano — «Y perdió la batalla naval de Drépano (Cicerón, Sobre la naturaleza de los dioses II 7;»
- `305_misiones_roma.js:126` **Livio IX 29** — nombres: Estacio, Silvas — «Horacio, Sátiras I 5; Cicerón, Las leyes II 58; Estacio, Silvas II 2, 12 («la reina de las calzadas», posterior);»
- `305_misiones_roma.js:187` **Plinio, Historia natural XXXIV 41** — nombres: Antología, Palatina, Antípatro — «Antología Palatina IX 58 (Antípatro de Sidón);»
- `310_esparta_pausanias.js:33` **Heródoto (VI 58** — nombres: Euripón, Agesilao, Skiás, Dromos, Agíadas, Pitane — «Los reyes de la familia de Euripón, la del rey Agesilao, se entierran aquí, cerca de la Skiás y del Dromos. Los de la otra familia real, los Agíadas, tienen sus tumbas en Pitane. Cuando muere un rey, dice»
- `310_esparta_pausanias.js:52` **Heródoto (IX 53** — nombres: Agíadas — «La aldea del noroeste, la de las familias más antiguas y la de las tumbas de los reyes Agíadas.»
- `323_juego_por_los_mapas.js:31` **Suetonio, Tito 7** — nombres: Coliseo — «El Coliseo se inaugura este año, 80 d.C., con cien días de fiestas (»
- `326_naturalista.js:21` **Estrabón (III 4,9** — nombres: Etimología — «Etimología de μάραθον;»
- `332_jugabilidad_10.js:82` **Constitución de los atenienses 60** — nombres: Areópago, Lisias — «El Areópago vigilaba los olivos sagrados (Lisias 7.22-25; Aristóteles,»
- `334_asociaciones.js:37` **Plinio, Historia natural XV 77** — nombres: Ruminal — «La higuera Ruminal (Livio I 4;»
- `343_jugabilidad_11.js:35` **Odisea I 123-124** — nombres: Demasiado — «Demasiado pronto: lo cortés era no preguntar hasta que el huésped hubiera comido (»
- `343_jugabilidad_11.js:76` **Heródoto II 109** — nombres: Babilonia — «>El gnomon lo trajeron de Babilonia (»
- `344_personajes_9_datos.js:3` **Heródoto I 135** — nombres: Relieves — «Relieves de Persépolis;»
- `415_clase_grecia.js:208` **Odisea I 29-43** — nombres: Orestíada — «Esquilo, Orestíada; Homero,»
- `415_clase_grecia.js:274` **Constitución de los atenienses 56** — nombres: Poética — «Aristóteles, Poética 4 (1449a); Aristóteles,»
- `415_clase_grecia.js:329` **Constitución de los atenienses 16** — nombres: Pisístrato — «Pisístrato»
- `900_creta_y_arranque.js:121` **Jenofonte, Anábasis I 2.9** — nombres: Ciro — «doscientos arqueros cretenses en el ejército de Ciro»
- `900_creta_y_arranque.js:305` **Metamorfosis II 846-875** — nombres: Mosco, Europa — «>Mosco, Europa 80-130; Ovidio,»

## Casan solo en los capítulos o versos vecinos (posible número desplazado)

- `010_contenido.js:730` **Heródoto VI 116** — está(n) cerca: Heracles
- `025_roma.js:23` **Suetonio, César 26** — está(n) cerca: Eneas, Dentro, Curia
- `029_roma.js:336` **Suetonio, Augusto 101** — está(n) cerca: Ancira, Roma
- `035_esparta_386_a_c_y.js:375` **Tucídides I 10** — está(n) cerca: Esparta
- `050_calendario_de_fiestas.js:272` **Metamorfosis X 162-219** — está(n) cerca: Ateneo
- `052_las_nueve_musas_mnemosine_y.js:1312` **Pausanias I 15.4** — está(n) cerca: Estoa
- `093_la_naturaleza_entre_las_ciudades.js:27` **Eneida XI 785** — está(n) cerca: Servio
- `093_la_naturaleza_entre_las_ciudades.js:94` **Eneida VIII 564** — está(n) cerca: Servio
- `093_la_naturaleza_entre_las_ciudades.js:130` **Eneida VII 697** — está(n) cerca: Hércules
- `093_la_naturaleza_entre_las_ciudades.js:136` **Suetonio, Augusto 28** — está(n) cerca: Roma
- `093_la_naturaleza_entre_las_ciudades.js:259` **Metamorfosis I 689-712** — está(n) cerca: Argos
- `103_mirar_con_atencion.js:40` **Heródoto I 53** — está(n) cerca: Apolo, Delfos
- `105_mar_abierto.js:268` **Eneida XI 271-274** — está(n) cerca: Diomedes, Troya, Venus
- `105_mar_abierto.js:274` **Suetonio, Augusto 28** — está(n) cerca: Roma
- `105_mar_abierto.js:278` **Odisea XII 39-54** — está(n) cerca: Ulises
- `106_vida_en_el_mar_sw2.js:35` **Odisea XII 39-54** — está(n) cerca: Ulises
- `106_vida_en_el_mar_sw2.js:104` **Tucídides VI 31.3** — está(n) cerca: Sicilia
- `110_roma.js:58` **Metamorfosis II 833-875** — está(n) cerca: Mosco
- `111_roma.js:60` **Metamorfosis II 833-875** — está(n) cerca: Mosco
- `111_roma.js:83` **Pausanias II 4.1** — está(n) cerca: Olímpica
- `113_templos_por_dentro.js:13` **Plinio, Historia natural XXXIV 64** — está(n) cerca: Lisipo
- `132_oficios_del_campo.js:59` **Suetonio, Augusto 28** — está(n) cerca: Roma
- `213_jugar_mas_2.js:138` **Suetonio, Vespasiano 23,4** — está(n) cerca: Senado
- `251_bestiario_leyendas.js:316` **Metamorfosis XV 622-744** — está(n) cerca: Periocha
- `267_vida_en_las_ciudades.js:30` **Apuleyo, Metamorfosis IX 11-13** — está(n) cerca: Modesto
- `281_atencion_2000.js:41` **Historia natural XXXIV 30** — está(n) cerca: Foro
- `282_alejandria.js:55` **Diodoro XVII 52** — está(n) cerca: Roma
- `282_alejandria.js:66` **Odisea IV 354-359** — está(n) cerca: Menelao, Troya
- `283_ostia_portus.js:41` **Suetonio, Claudio 20** — está(n) cerca: Dentro
- `284_acropolis_golvin.js:11` **Pausanias I 26.5** — está(n) cerca: Cécrope
- `285_tebas_egipto.js:116` **Heródoto II 37** — está(n) cerca: Amón
- `285_tebas_egipto.js:129` **Diodoro I 45-46** — está(n) cerca: Amón
- `287_giza.js:60` **Heródoto II 124** — está(n) cerca: Kefrén
- `295_inframundo_completo.js:188` **Odisea XI 572-575** — está(n) cerca: Ulises
- `295_inframundo_completo.js:188` **Odisea XI 572-575** — está(n) cerca: Ulises
- `304_misiones_atenas.js:12` **Constitución de los atenienses 52** — está(n) cerca: Atenas
- `304_misiones_atenas.js:17` **Tucídides VI 27** — está(n) cerca: Sicilia
- `304_misiones_atenas.js:84` **Tucídides VIII 73** — está(n) cerca: Nicias
- `304_misiones_atenas.js:86` **Tucídides VIII 73** — está(n) cerca: Nicias
- `305_misiones_roma.js:117` **Pausanias I 28** — está(n) cerca: Areópago
- `310_esparta_pausanias.js:20` **Tucídides I 87** — está(n) cerca: Esparta
- `323_juego_por_los_mapas.js:36` **Suetonio, Augusto 38** — está(n) cerca: Foro
- `324_inscripciones_y_atletismo.js:42` **Suetonio, Tito 8** — está(n) cerca: Pompeya
- `332_jugabilidad_10.js:26` **Constitución de los atenienses 51** — está(n) cerca: Atenas
- `900_creta_y_arranque.js:297` **Ilíada IV 105-111** — está(n) cerca: Pándaro
